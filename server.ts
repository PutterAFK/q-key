import express, { Request, Response } from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import dotenv from 'dotenv';
import { handleAiChat } from './server/geminiService.js';
import { QKEY_KNOWLEDGE_BASE, queryKnowledgeBase } from './src/services/ragKnowledgeBase.js';
import { getFirebaseAdminStatus, verifyFirebaseBearerToken } from './server/firebaseAdmin.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

// Basic security headers
app.use((_req: Request, res: Response, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple in-memory rate limiter for AI endpoints (30 requests / minute / IP)
const aiRateLimitMap = new Map<string, { count: number; resetAt: number }>();
const AI_RATE_LIMIT_MAX = 30;
const AI_RATE_LIMIT_WINDOW_MS = 60_000;

function aiRateLimiter(req: Request, res: Response, next: () => void) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const entry = aiRateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    aiRateLimitMap.set(ip, { count: 1, resetAt: now + AI_RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (entry.count >= AI_RATE_LIMIT_MAX) {
    return res.status(429).json({
      error: 'Too many AI requests. Please wait a minute and try again.',
    });
  }

  entry.count += 1;
  return next();
}

// Body parser: keep global limit small (1MB); allow 25MB only for PDF upload endpoint
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Firebase Admin Status Check Endpoint
app.get('/api/firebase/status', (_req: Request, res: Response) => {
  const status = getFirebaseAdminStatus();
  res.json(status);
});

// Firebase Token Verification Endpoint (Accepts Bearer Token from Frontend)
app.get('/api/firebase/verify-token', async (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  const result = await verifyFirebaseBearerToken(authHeader);

  if (!result.valid) {
    return res.status(result.statusCode).json({
      valid: false,
      error: result.error,
    });
  }

  return res.status(200).json({
    valid: true,
    uid: result.uid,
    authTime: result.decodedToken?.auth_time,
    issuer: result.decodedToken?.iss,
    signProvider: result.decodedToken?.firebase?.sign_in_provider,
  });
});

// Health Check API
app.get('/api/ai/health', (_req: Request, res: Response) => {
  const hasGeminiKey = Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY');
  res.json({
    status: 'ok',
    service: 'Q-KEY AI Quantum Intelligence Assistant',
    model: 'gemini-3.8-flash',
    engine: hasGeminiKey ? 'Gemini 3.8 Flash (Active)' : 'Q-KEY Verified Quantum RAG Engine (Fallback)',
    hasGeminiKey,
    knowledgeBaseSourcesCount: QKEY_KNOWLEDGE_BASE.length,
    timestamp: Date.now(),
  });
});

// Sources List API
app.get('/api/ai/sources', (req: Request, res: Response) => {
  const query = (req.query.q as string) || '';
  if (query.trim()) {
    const results = queryKnowledgeBase(query, 10);
    return res.json({ sources: results });
  }
  return res.json({ sources: QKEY_KNOWLEDGE_BASE });
});

// Chat API Endpoint
app.post('/api/ai/chat', aiRateLimiter, async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    if (!payload || !payload.message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await handleAiChat(payload);
    return res.json(response);
  } catch (error: any) {
    console.error('[API /api/ai/chat] Error:', error);
    return res.status(500).json({
      error: 'Failed to process AI chat request',
      details: error?.message || 'Internal Server Error',
    });
  }
});

// Dedicated Paper Analyzer Endpoint (allows up to 25MB for base64 PDF uploads)
app.post('/api/ai/analyze-paper', aiRateLimiter, express.json({ limit: '25mb' }), async (req: Request, res: Response) => {
  try {
    const { filename, base64Data, mimeType, language = 'en', customQuery } = req.body;
    if (!base64Data) {
      return res.status(400).json({ error: 'Paper document content is required' });
    }

    const isThai = language === 'th';
    const analysisPrompt = isThai
      ? `กรุณาวิเคราะห์เอกสารงานวิจัยควอนตัม "${filename || 'เอกสารที่อัปโหลด'}" อย่างละเอียดตามโครงสร้างทางวิทยาศาสตร์ต่อไปนี้:
1. บทคัดย่อ (Abstract Summary)
2. วัตถุประสงค์การวิจัย (Research Objectives)
3. ระเบียบวิธีวิจัย (Methodology & Theoretical Framework)
4. การตั้งค่าการทดลอง (Experimental Setup / Optical Architecture)
5. ผลการทดลองและค่าชี้วัดสำคัญ (Key Results, QBER, Key Rates, Transmission Distance)
6. ข้อจำกัดของการวิจัย (Limitations & Vulnerabilities)
7. ทิศทางการวิจัยในอนาคต (Future Work)
${customQuery ? `\nคำถามเพิ่มเติมจากผู้ใช้: ${customQuery}` : ''}

ข้อกำหนดสำคัญ:
- อ้างอิงหมายเลขหน้าหรือหัวข้อสำหรับข้อค้นพบแต่ละข้อ
- หากเอกสารไม่ได้ระบุข้อมูลในหัวข้อใด ให้ระบุอย่างชัดเจนว่า "เอกสารไม่ได้ระบุข้อมูลนี้"
- รักษาความถูกต้องทางวิทยาศาสตร์และคำศัพท์เฉพาะทาง (เช่น BB84, QBER, SPAD, SNSPD, Dark Counts)`
      : `Please provide a rigorous academic analysis of the quantum research document "${filename || 'Uploaded Document'}" covering the following 7 core sections:
1. Abstract & Core Claim
2. Research Objectives
3. Methodology & Theoretical Framework
4. Experimental Setup (Optical Architecture, Photon Source, Detector Type, Wavelength)
5. Key Results & Metrics (QBER, Secret Key Rate, Distance, Channel Loss)
6. Limitations & Vulnerabilities (e.g., trusted nodes, PNS attacks, detector saturation)
7. Future Work & Open Problems
${customQuery ? `\nUser Specific Question: ${customQuery}` : ''}

Strict Guidelines:
- Include page references or section headings for all extracted claims.
- If the document lacks sufficient data for any section, explicitly declare: "The document does not provide sufficient data for this section."
- Preserve exact physical units and scientific terminology (e.g., BB84, MUB, QBER, Poissonian distribution, CSS codes).`;

    const response = await handleAiChat({
      mode: 'paper_analyzer',
      message: analysisPrompt,
      language,
      pdfAttachment: {
        filename: filename || 'uploaded_paper.pdf',
        base64Data,
        mimeType: mimeType || 'application/pdf',
      },
    });

    return res.json(response);
  } catch (error: any) {
    console.error('[API /api/ai/analyze-paper] Error:', error);
    return res.status(500).json({
      error: 'Failed to analyze research paper',
      details: error?.message || 'Internal Server Error',
    });
  }
});

// Dedicated Simulation Analysis Endpoint
app.post('/api/ai/simulation-analysis', aiRateLimiter, async (req: Request, res: Response) => {
  try {
    const { simulationState, query, language = 'en' } = req.body;
    if (!simulationState) {
      return res.status(400).json({ error: 'simulationState is required' });
    }

    const defaultQuery = language === 'th' 
      ? 'ช่วยวิเคราะห์ผลการจำลอง BB84 ชุดนี้อย่างละเอียด ทั้งอัตราการร่อนกุญแจ ค่า QBER สาเหตุของความคลาดเคลื่อน และความปลอดภัยเทียบกับเกณฑ์ Shor-Preskill'
      : 'Provide a thorough scientific audit of this BB84 simulation run, including sifting yield, measured QBER, physical cause of any bit errors, and security verdict against the Shor-Preskill bound.';

    const response = await handleAiChat({
      mode: 'simulation_assistant',
      message: query || defaultQuery,
      language,
      context: {
        simulationState,
        currentPage: 'simulation',
      },
    });

    return res.json(response);
  } catch (error: any) {
    console.error('[API /api/ai/simulation-analysis] Error:', error);
    return res.status(500).json({
      error: 'Failed to analyze simulation state',
      details: error?.message || 'Internal Server Error',
    });
  }
});

// Serve frontend with Vite middlewares in dev or static in production
async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
    app.use((_req: Request, res: Response) => {
      res.status(404).send('404 Not Found');
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Q-KEY Full-Stack] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
