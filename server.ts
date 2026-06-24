import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

// Fix types for ESM globals
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Statistics Database Interface
interface Stats {
  totalVisitors: number;
  totalPhotons: number;
  totalKeys: number;
  totalQuizzes: number;
  totalMissions: number;
}

const STATS_FILE = path.join(process.cwd(), 'stats.json');

function getStats(): Stats {
  const defaultStats: Stats = {
    totalVisitors: 1248,
    totalPhotons: 42800,
    totalKeys: 8240,
    totalQuizzes: 1450,
    totalMissions: 1120
  };

  try {
    if (fs.existsSync(STATS_FILE)) {
      const data = fs.readFileSync(STATS_FILE, 'utf-8');
      return { ...defaultStats, ...JSON.parse(data) };
    } else {
      fs.writeFileSync(STATS_FILE, JSON.stringify(defaultStats, null, 2));
      return defaultStats;
    }
  } catch (error) {
    console.error('Error reading stats file:', error);
    return defaultStats;
  }
}

function saveStats(stats: Stats) {
  try {
    fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2));
  } catch (error) {
    console.error('Error writing stats file:', error);
  }
}

// Assessment scoring database
interface AssessmentData {
  preTestScore: number | null;
  postTestScore: number | null;
}

const ASSESSMENT_FILE = path.join(process.cwd(), 'assessment.json');

function getAssessment(): AssessmentData {
  const defaultAssessment: AssessmentData = {
    preTestScore: null,
    postTestScore: null,
  };

  try {
    if (fs.existsSync(ASSESSMENT_FILE)) {
      const data = fs.readFileSync(ASSESSMENT_FILE, 'utf-8');
      return { ...defaultAssessment, ...JSON.parse(data) };
    } else {
      fs.writeFileSync(ASSESSMENT_FILE, JSON.stringify(defaultAssessment, null, 2));
      return defaultAssessment;
    }
  } catch (error) {
    console.error('Error reading assessment file:', error);
    return defaultAssessment;
  }
}

function saveAssessment(data: AssessmentData) {
  try {
    fs.writeFileSync(ASSESSMENT_FILE, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing assessment file:', error);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize server-side Gemini client safely
  let ai: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY') {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });
      console.log('Gemini AI initialized successfully.');
    } catch (e) {
      console.error('Failed to initialize Gemini AI Client:', e);
    }
  } else {
    console.warn('GEMINI_API_KEY environment variable is not configured or uses placeholder.');
  }

  // --- API Routes ---

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', apiConfigured: !!ai });
  });

  // Get current educational statistics
  app.get('/api/stats', (req, res) => {
    try {
      const stats = getStats();
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Error getting stats' });
    }
  });

  // Increment and get visitor count
  app.post('/api/stats/visit', (req, res) => {
    try {
      const stats = getStats();
      stats.totalVisitors += 1;
      saveStats(stats);
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Error updating visitor stats' });
    }
  });

  // Increment specific action metric
  app.post('/api/stats/update', (req, res) => {
    try {
      const { type, amount = 1 } = req.body;
      const stats = getStats();
      if (type === 'photons') {
        stats.totalPhotons += amount;
      } else if (type === 'keys') {
        stats.totalKeys += amount;
      } else if (type === 'quizzes') {
        stats.totalQuizzes += amount;
      } else if (type === 'missions') {
        stats.totalMissions += amount;
      }
      saveStats(stats);
      res.json(stats);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Error updating metric stats' });
    }
  });

  // Get assessment results
  app.get('/api/assessment', (req, res) => {
    try {
      const assessment = getAssessment();
      res.json(assessment);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Error getting assessment' });
    }
  });

  // Update assessment results
  app.post('/api/assessment', (req, res) => {
    try {
      const { preTestScore, postTestScore } = req.body;
      const assessment = getAssessment();
      if (preTestScore !== undefined) {
        assessment.preTestScore = preTestScore;
      }
      if (postTestScore !== undefined) {
        assessment.postTestScore = postTestScore;
      }
      saveAssessment(assessment);
      res.json(assessment);
    } catch (error: any) {
      res.status(500).json({ error: error.message || 'Error saving assessment' });
    }
  });

  // Chat with Quantum Guide AI
  app.post('/api/chat', async (req, res) => {
    const { messages, simulatorState } = req.body;

    if (!messages || !Array.isArray(messages)) {
      res.status(400).json({ error: 'Invalid messages format' });
      return;
    }

    // Prepare system instructions context
    let systemInstruction = `You are "Quantum Guide AI", an expert learning assistant for the Quantum Quest platform, a platform specialized in teaching the BB84 QKD (Quantum Key Distribution) protocol.

Keep your explanations friendly, easy to understand, educational, and scientifically precise. State visual representations simply.
Respond in the language of the user's latest prompt (Thai if Thai, English if English).

Context:
- BB84 uses 2 conjugate bases: + (Rectilinear) and x (Diagonal).
- Photons are polarized:
  * In + base: Bit 0 is Vertical (↕), Bit 1 is Horizontal (↔).
  * In x base: Bit 0 is Diagonal 135° (↖), Bit 1 is Diagonal 45° (↗).
- Bob measures with a random basis. If it matches, he gets 100% correct bit. If not, 50% random chance.
- Eve's active intercept-resend attack forces 25% errors (QBER) in sifted key because she disrupts quantum superposition.
- Absolute security is based on No-Cloning Theorem and Heisenberg's Uncertainty Principle.
- If QBER > 11%, they discard the key.

`;

    if (simulatorState) {
      systemInstruction += `\n\nCurrent Simulator Status to help explain the user's current situation:
- Alice sent bit: ${simulatorState.aliceBit}, basis: ${simulatorState.aliceBasis}
- Bob chose basis: ${simulatorState.bobBasis}
- Eve Attack is: ${simulatorState.eveActive ? 'ENABLED (Intercept-and-Resend)' : 'DISABLED (Secure Channel)'}
- Key size generated: ${simulatorState.keyLength} bits
- Estimated QBER: ${simulatorState.qber}%
\n`;
    }

    if (!ai) {
      // Return a simulated high-quality response if API Key is not set or placeholder
      const lastMessage = messages[messages.length - 1]?.text || '';
      const isThai = /[\u0e00-\u0e7f]/.test(lastMessage);

      let fallbackText = '';
      if (isThai) {
        fallbackText = `ขออภัยครับ ขณะนี้ระบบไม่ได้เชื่อมต่อกุญแจลับ API (GEMINI_API_KEY) แต่ผมสามารถตอบคำถามจำลองได้ดังนี้ครับ:\n\n**BB84 QKD** เป็นโปรโตคอลแลกเปลี่ยนกุญแจความลับเชิงควอนตัม ซึ่งอาศัยหลักการทางรูปฟิสิกส์ (เช่น ทฤษฎีการห้ามโคลนนิ่ง - No-Cloning Theorem) ทำให้ผู้รับคือบ๊อบและผู้ส่งคืออลิซพบว่ามีบุคคลที่สาม (อีฟ) มาทำการดักจับวัดค่ากลางทางได้โดยดูจากค่าอัตราความผิดพลาดควอนตัม (QBER) หากค่า QBER สูงกว่า 11% กุญแจลับชุดนั้นจะถูกคัดทิ้งทันทีเพื่อประโยชน์ในด้านความปลอดภัยอย่างสมบูรณ์แบบครับ!`;
      } else {
        fallbackText = `No GEMINI_API_KEY is currently initialized, but here is a quick overview of BB84:\n\n**BB84 QKD** is a Quantum Key Distribution protocol. It allows Alice and Bob to trade secure cryptographic keys. By measuring physical properties of single photons (polarizations), any interception by an eavesdropper (Eve) immediately modifies the state of the particles. Hence establishing an abnormal Quantum Bit Error Rate (QBER). If QBER exceeds 11% (classically ~25% under full attack), the key is discarded to ensure mathematically complete security!`;
      }

      res.json({ text: fallbackText });
      return;
    }

    try {
      // Map structures to format required by the latest SDK
      const contents = messages.map((m) => ({
        role: m.sender === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      }));

      const modelName = 'gemini-3.5-flash';
      const result = await ai.models.generateContent({
        model: modelName,
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ text: result.text });
    } catch (error: any) {
      console.error('Error generating content from Gemini API:', error);
      res.status(500).json({ error: error.message || 'Error executing AI Guide' });
    }
  });

  // --- Serve Frontend Application ---

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Quantum Quest running at http://localhost:${PORT}`);
  });
}

startServer();
