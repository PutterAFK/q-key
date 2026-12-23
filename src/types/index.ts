export type NavigationPage =
  | 'home'
  | 'learning-path'
  | 'simulation'
  | 'message-decoder'
  | 'missions'
  | 'applications'
  | 'assessment'
  | 'achievements'
  | 'research'
  | 'learning-dashboard'
  | 'admin-dashboard'
  | 'certificate-verification'
  | 'qkey-ai';

export type QuantumBasis = '+' | 'x'; // '+' is Rectilinear (0° / 90°), 'x' is Diagonal (45° / 135°)

export interface LessonContent {
  id: string;
  title: string;
  level: 1 | 2 | 3;
  levelName: string;
  readingTime: string;
  overview: string;
  keyConcepts: string[];
  detailedContent: {
    sectionTitle: string;
    paragraphs: string[];
    formulaOrCode?: string;
  }[];
  quickCheck: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface PhotonTransmission {
  id: number;
  aliceBit: 0 | 1;
  aliceBasis: QuantumBasis;
  alicePolarization: '0°' | '90°' | '45°' | '135°';
  aliceStateSymbol: string; // e.g. |0⟩, |1⟩, |+⟩, |-⟩
  eveIntercepted: boolean;
  eveBasis?: QuantumBasis;
  eveMeasuredBit?: 0 | 1;
  bobBasis: QuantumBasis;
  bobMeasuredBit: 0 | 1;
  basesMatch: boolean;
  sifted: boolean;
  isError: boolean;
}

export type SimulationMode = 'learning' | 'experiment' | 'challenge';

export interface Mission {
  id: string;
  tier: 1 | 2 | 3 | 4;
  tierName: string;
  title: string;
  description: string;
  objectives: string[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert' | string;
  xpReward: number;
  isUnlocked: boolean;
  isCompleted: boolean;
  requiredMissionId?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  timeline: string;
  country: string;
  organizations: string[];
  overview: string;
  technologyUsed: string[];
  howItWorks: string;
  experimentalResults: {
    keyRate: string;
    distance: string;
    qber: string;
    duration: string;
  };
  limitations: string[];
  connectionToBB84: string;
  references: {
    title: string;
    authors: string;
    source: string;
    year: number;
    doi?: string;
  }[];
}

export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'true-false';
  section: 'pre-test' | 'lesson-check' | 'post-test';
  lessonId?: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface ResearchDocument {
  id: string;
  title: string;
  authors: string[];
  year: number;
  category: 'Educational Knowledge' | 'Scientific Knowledge' | 'Research Papers' | 'Real-World Applications' | string;
  abstract: string;
  doi: string;
  originalSource: string;
  verificationStatus: 'Peer-Reviewed' | 'Academic Standard' | 'Field Report' | 'Foundational Paper' | string;
  keyFindings: string[];
}

export interface UserCertificate {
  certificateId: string;
  recipientName: string;
  issueDate: string;
  postTestScore: number;
  isEligible: boolean;
  status: 'Verified' | 'Revoked' | 'Pending Verification';
  verifiedBy: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  timestamp: string;
  mode: 'tutor' | 'researcher' | 'paper_analyzer' | 'simulation_assistant' | 'explorer';
  content: string;
  sources?: {
    id: string;
    titleEn: string;
    titleTh: string;
    authors?: string;
    year?: number;
    doi?: string;
    sourceName: string;
    verifiedStatus: string;
  }[];
  model?: string;
  isGrounded?: boolean;
  scientificConfidence?: 'verified' | 'peer-reviewed' | 'theoretical' | 'educational';
  attachmentName?: string;
}
