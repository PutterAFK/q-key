import { GoogleGenAI } from '@google/genai';
import { QKEY_KNOWLEDGE_BASE, KnowledgeSource, queryKnowledgeBase } from '../src/services/ragKnowledgeBase.js';

export interface ChatRequestPayload {
  mode: 'tutor' | 'researcher' | 'paper_analyzer' | 'simulation_assistant' | 'explorer';
  message: string;
  language: 'en' | 'th';
  context?: {
    currentPage?: string;
    lessonId?: string;
    lessonTitle?: string;
    level?: number;
    simulationState?: any;
    missionId?: string;
  };
  history?: {
    sender: 'user' | 'assistant';
    content: string;
  }[];
  pdfAttachment?: {
    filename: string;
    base64Data: string; // base64 without prefix
    mimeType: string;
  };
}

export interface ChatResponsePayload {
  reply: string;
  sources: KnowledgeSource[];
  mode: string;
  model: string;
  isGrounded: boolean;
  scientificConfidence: 'verified' | 'peer-reviewed' | 'theoretical' | 'educational';
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export async function handleAiChat(payload: ChatRequestPayload): Promise<ChatResponsePayload> {
  const { mode, message, language = 'en', context, history = [], pdfAttachment } = payload;
  const isThai = language === 'th';

  // 1. RAG Knowledge Retrieval
  const relevantSources = queryKnowledgeBase(message, 3);

  // Format retrieved sources for grounding
  const sourcesContextBlock = relevantSources
    .map(
      (s, idx) =>
        `[Source ${idx + 1}] Title: ${s.titleEn} (${s.titleTh})\nAuthors: ${s.authors || 'N/A'}, Year: ${s.year || 'N/A'}\nDOI: ${s.doi || 'N/A'}\nStatus: ${s.verifiedStatus}\nContent:\n${isThai ? s.contentTh : s.contentEn}`
    )
    .join('\n\n---\n\n');

  // Format simulation context if available
  let simContextBlock = '';
  if (context?.simulationState) {
    const s = context.simulationState;
    simContextBlock = `\n[LIVE BB84 SIMULATION STATE AUDIT]:
Total Photons Generated: ${s.totalPhotons ?? 'N/A'}
Eve Eavesdropping Active: ${s.eveActive ? 'YES (Intercept-Resend)' : 'NO (Clean Channel)'}
Sifted Photon Count: ${s.siftedCount ?? 'N/A'}
Matching Bases Count: ${s.matchedCount ?? 'N/A'}
Error Bits Detected: ${s.errorCount ?? 'N/A'}
Current Measured QBER: ${s.qber !== undefined ? s.qber + '%' : 'N/A'}
Raw Key Length: ${s.rawKeyLength ?? 'N/A'}
Final Secret Key Length: ${s.secretKeyLength ?? 'N/A'}
Alice Sample Key: ${s.aliceKey || 'N/A'}
Bob Sample Key: ${s.bobKey || 'N/A'}
Transmissions Evaluated: ${Array.isArray(s.transmissionsSummary) ? s.transmissionsSummary.length : 0} photons
Note for Assistant: Use these exact simulation values. Never fabricate or alter the user's recorded QBER or photon numbers.`;
  }

  // Format educational lesson context
  let lessonContextBlock = '';
  if (context?.lessonTitle || context?.lessonId) {
    lessonContextBlock = `\n[CURRENT LEARNING CONTEXT]:
Lesson Title: ${context.lessonTitle || 'N/A'} (ID: ${context.lessonId || 'N/A'})
Academic Level: Level ${context.level || 1}
Current Page: ${context.currentPage || 'learning-path'}`;
  }

  // System instruction based on mode and language
  const systemInstruction = `You are Q-KEY AI (Quantum Intelligence Assistant), the specialized scientific AI engine for the Q-KEY educational platform.
Your expertise is strictly focused on Quantum Key Distribution (QKD), the BB84 protocol, photon polarization, quantum measurement, sifting, error estimation (QBER), cascade information reconciliation, privacy amplification, and verified real-world QKD networks.
Do NOT introduce unrelated quantum computing topics such as Grover's or Shor's factoring algorithms or quantum teleportation unless directly relevant to BB84 security proofs.

CORE INSTRUCTIONS:
1. Language: Always respond naturally and fluently in ${isThai ? 'THAI (ภาษาไทย)' : 'ENGLISH'}. Preserve essential scientific terms, symbols, and mathematical notations (e.g., BB84, QKD, QBER, MUB, |H⟩, |V⟩, |D+⟩, |D-⟩, 11% Shor-Preskill bound, Shannon entropy).
2. Mode Persona:
   - 'tutor': Patient, pedagogical quantum educator. Explain concepts clearly, break down math step-by-step, explain why quiz choices are right or wrong. For missions/challenges, give guided hints instead of doing the work for the student.
   - 'simulation_assistant': Scientific simulation analyst. Deeply analyze the user's live simulation telemetry provided below. Explain deviations from theoretical bounds (e.g., why 16 photons may give 25% or 0% due to small-sample variance, why Eve introduces ~25% QBER, why basis mismatches discard 50% of photons). NEVER invent numbers.
   - 'researcher': Academic research companion. Prioritize reviewed papers, explain experimental methodology, compare findings, cite verified DOIs and authors. Never fabricate fake citations.
   - 'paper_analyzer': Scientific document reviewer. Rigorously analyze uploaded research paper content across Abstract, Objectives, Methodology, Setup, Results, Limitations, and Future Work with section references.
   - 'explorer': Field engineering expert. Explain real-world deployments (Tokyo QKD, SECOQC, Toshiba/NEC, Satellite Micius). Clarify that not every QKD network uses BB84 (many use DPS, COW, or Decoy States).
3. Scientific Rigor:
   - When citing verified papers from the knowledge base, cite their titles, authors, and DOIs.
   - If evidence is uncertain or experimental limits exist, explicitly acknowledge it.
   - Do not claim all QKD deployments use pure single photons (point out weak coherent pulses and decoy states).

GROUNDED KNOWLEDGE BASE EXTRACTS:
${sourcesContextBlock || 'No direct document matches found in database.'}
${simContextBlock}
${lessonContextBlock}`;

  const ai = getGeminiClient();

  if (ai) {
    try {
      const contentsParts: any[] = [];

      // If PDF attachment is provided, attach as inlineData
      if (pdfAttachment?.base64Data && pdfAttachment.mimeType === 'application/pdf') {
        contentsParts.push({
          inlineData: {
            mimeType: 'application/pdf',
            data: pdfAttachment.base64Data,
          },
        });
      }

      // Add recent history if available
      const historyContext = history.length > 0 
        ? history.slice(-4).map((h) => `${h.sender === 'user' ? 'User' : 'Q-KEY AI'}: ${h.content}`).join('\n') + '\n\n'
        : '';

      const promptText = `${historyContext}User Request (${mode} mode):\n${message}`;
      contentsParts.push({ text: promptText });

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: contentsParts.length === 1 ? contentsParts[0].text : { parts: contentsParts },
        config: {
          systemInstruction,
        },
      });

      const replyText = response.text || (isThai ? 'ขออภัย ไม่สามารถสร้างคำตอบได้ในขณะนี้' : 'Apologies, unable to generate a response at this moment.');

      return {
        reply: replyText,
        sources: relevantSources,
        mode,
        model: 'gemini-3.8-flash',
        isGrounded: relevantSources.length > 0,
        scientificConfidence: relevantSources.length > 0 ? 'peer-reviewed' : 'educational',
      };
    } catch (err: any) {
      console.error('[Q-KEY AI] Gemini API Error, activating local RAG fallback:', err?.message || err);
    }
  }

  // Graceful fallback to local verified RAG knowledge generation
  const fallbackReply = generateFallbackResponse(message, mode, isThai, relevantSources, context);

  return {
    reply: fallbackReply,
    sources: relevantSources,
    mode,
    model: 'qkey-rag-engine-v1',
    isGrounded: true,
    scientificConfidence: 'verified',
  };
}

function generateFallbackResponse(
  message: string,
  mode: string,
  isThai: boolean,
  sources: KnowledgeSource[],
  context?: any
): string {
  const primarySource = sources[0];

  if (mode === 'simulation_assistant' && context?.simulationState) {
    const s = context.simulationState;
    if (isThai) {
      return `### การวิเคราะห์ผลการจำลอง BB84 ทางวิทยาศาสตร์

จากการตรวจสอบข้อมูลการส่งโฟตอนจริงจำนวน **${s.totalPhotons ?? 16} อนุภาค**:
- **สถานะการดักฟัง (Eve Interception)**: ${s.eveActive ? 'เปิดใช้งาน (ตรวจพบการแทรกแซง)' : 'ปิดใช้งาน (ช่องสัญญาณสะอาด)'}
- **จำนวนบิตที่ร่อนได้ (Sifted Key)**: ${s.siftedCount ?? 0} บิต (ฐานตรงกัน ${s.matchedCount ?? 0} บิต จากทั้งหมด คิดเป็น ~${Math.round(((s.matchedCount ?? 0) / (s.totalPhotons || 1)) * 100)}%)
- **จำนวนบิตที่คลาดเคลื่อน (Bit Errors)**: ${s.errorCount ?? 0} บิต
- **ค่าความผิดพลาด QBER ที่วัดได้**: **${s.qber !== undefined ? s.qber + '%' : '0%'}**
- **ความยาวกุญแจลับสุดท้าย**: **${s.secretKeyLength ?? 0} บิต**

**คำอธิบายเชิงฟิสิกส์**:
${
  s.eveActive
    ? `ค่า QBER วัดได้อยู่ที่ ${s.qber}% ซึ่งสอดคล้องกับทฤษฎีการดักฟังแบบ Intercept-resend (ทางทฤษฎี Eve ทำให้เกิด QBER เฉลี่ย 25% เพราะเธอสุ่มฐานผิด 50% ของเวลา และทำให้โฟตอนยุบตัว เมื่อ Bob วัดจะได้ผลลัพธ์ผิดพลาด 50% ของรอบนั้น: 0.5 × 0.5 = 25%) ${
        s.qber > 11
          ? 'เนื่องจากค่า QBER สูงเกินเกณฑ์ Shor-Preskill (11%) ระบบจึงไม่สามารถสกัดกุญแจลับได้อย่างปลอดภัยและต้องยกเลิกเซสชัน'
          : 'ค่า QBER อยู่ในเกณฑ์ที่สามารถแก้ไขข้อผิดพลาดและขยายความเป็นส่วนตัวได้'
      }`
    : `เนื่องจากไม่มีการดักฟังในช่องสัญญาณ ค่า QBER จึงมีค่าใกล้ 0% ทำให้บิตของ Alice และ Bob ตรงกันทั้งหมดในส่วนของกุญแจที่ร่อนแล้ว`
}`;
    } else {
      return `### BB84 Scientific Simulation Telemetry Audit

Based on your live transmission of **${s.totalPhotons ?? 16} photons**:
- **Eavesdropping Status**: ${s.eveActive ? 'ACTIVE (Eve Intercept-Resend detected)' : 'INACTIVE (Clean quantum fiber)'}
- **Sifted Key Yield**: ${s.siftedCount ?? 0} bits (${s.matchedCount ?? 0} basis matches out of ${s.totalPhotons}, yield: ~${Math.round(((s.matchedCount ?? 0) / (s.totalPhotons || 1)) * 100)}%)
- **Measured Error Bits**: ${s.errorCount ?? 0} bits
- **Measured QBER**: **${s.qber !== undefined ? s.qber + '%' : '0%'}**
- **Distilled Secret Key Length**: **${s.secretKeyLength ?? 0} bits**

**Physical Interpretation**:
${
  s.eveActive
    ? `Your measured QBER is ${s.qber}%. In BB84, full intercept-resend eavesdropping by Eve introduces an expected 25% QBER (Eve guesses the wrong basis 50% of the time, collapsing the qubit; Bob then measures in Alice's basis and gets an incorrect result 50% of those times: 0.5 × 0.5 = 25%). ${
        s.qber > 11
          ? 'Because QBER exceeds the 11.0% Shor-Preskill threshold, the quantum session is deemed compromised and must be aborted.'
          : 'QBER is within distillable bounds for error reconciliation and privacy amplification.'
      }`
    : `With no eavesdropping on the channel, measured QBER remains near 0%, yielding a clean sifted key between Alice and Bob.`
}`;
    }
  }

  if (primarySource) {
    if (isThai) {
      return `### บทวิเคราะห์ทางวิทยาศาสตร์จากฐานข้อมูล Q-KEY

**หัวข้ออ้างอิง**: ${primarySource.titleTh} (${primarySource.titleEn})
**ผู้วิจัย/ผู้แต่ง**: ${primarySource.authors || 'สถาบันวิจัยชั้นนำ'} (${primarySource.year})
**แหล่งอ้างอิงและ DOI**: [${primarySource.sourceName}](https://doi.org/${primarySource.doi}) (DOI: ${primarySource.doi})
**สถานะการตรวจสอบ**: ${primarySource.verifiedStatus}

**สาระสำคัญทางวิทยาศาสตร์**:
${primarySource.contentTh}

---
*คำแนะนำจาก Q-KEY AI: ข้อมูลนี้ได้รับการตรวจสอบตรงตามหลักสูตรฟิสิกส์ควอนตัมและเอกสารวิจัยต้นฉบับ หากต้องการเจาะลึกสมการหรือการนำไปใช้ในการทดลอง สามารถระบุคำถามเพิ่มเติมได้ทันที*`;
    } else {
      return `### Scientific Analysis from Q-KEY Knowledge Repository

**Reference Document**: ${primarySource.titleEn}
**Authors**: ${primarySource.authors || 'Lead Quantum Researchers'} (${primarySource.year})
**Source & DOI**: [${primarySource.sourceName}](https://doi.org/${primarySource.doi}) (DOI: ${primarySource.doi})
**Verification Status**: ${primarySource.verifiedStatus}

**Scientific Synthesis**:
${primarySource.contentEn}

---
*Q-KEY AI Guidance: This explanation is rigorously grounded in peer-reviewed quantum physics foundations. If you would like to delve deeper into the mathematical proof or experimental implementations, feel free to ask follow-up questions.*`;
    }
  }

  if (isThai) {
    return `### คำตอบจาก Q-KEY AI (Quantum Intelligence Assistant)

เกี่ยวกับคำถาม: "${message}"

ในระบบ Quantum Key Distribution (QKD) โพรโทคอล BB84 ป้องกันการดักฟังด้วยกฎฟิสิกส์ ไม่ใช่ความยากในการคำนวณ:
1. **ทฤษฎีบทห้ามโคลน (No-Cloning Theorem)**: ผู้ดักฟังไม่สามารถทำสำเนาโฟตอนเดี่ยวที่อยู่ในสถานะซ้อนทับได้โดยไม่ทำลายสถานะเดิม
2. **การยุบตัวของสถานะควอนตัม**: การวัดค่าโดยเลือกฐานผิดจะรบกวนโฟตอนและสร้างข้อผิดพลาด QBER เฉลี่ย 25% ซึ่งถูกตรวจจับได้ทันทีในขั้นตอนการร่อนกุญแจ
3. **เกณฑ์ความปลอดภัย Shor-Preskill**: หาก QBER ไม่เกิน 11% ทั้งสองฝ่ายจะสามารถสกัดกุญแจลับได้อย่างสมบูรณ์แบบด้วย One-Time Pad`;
  }

  return `### Response from Q-KEY AI (Quantum Intelligence Assistant)

Regarding: "${message}"

In Quantum Key Distribution (QKD), BB84 guarantees physical security via fundamental physical invariants:
1. **No-Cloning Theorem**: An eavesdropper cannot duplicate an unknown quantum state without disturbing it.
2. **State Collapse & Error Introduction**: Measuring in the incorrect conjugate basis irreversibly alters the photon state, causing an average 25% QBER that is immediately detectable during classical sifting.
3. **Shor-Preskill Security Bound**: As long as measured QBER is strictly below 11.0%, legitimate parties can extract an information-theoretically secure One-Time Pad key using Cascade error correction and privacy amplification.`;
}
