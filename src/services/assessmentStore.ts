import { 
  ExamQuestion, 
  ExamSetId, 
  AssessmentTopicId, 
  TOPIC_METADATA, 
  getExamSet 
} from '../data/examSetsData';

export interface ExamAttempt {
  id: string;
  type: 'pre-test' | 'post-test';
  setId: ExamSetId;
  startedAt: number; // epoch ms
  submittedAt?: number;
  durationSeconds: number; // 1200 seconds (20 min)
  answers: Record<string, number>; // questionId -> originalOptionIndex (0..3)
  shuffledQuestionIds: string[]; // randomized question order
  optionPermutations: Record<string, number[]>; // questionId -> [origIdx0, origIdx1, origIdx2, origIdx3]
  score: number;
  totalQuestions: number;
  percentage: number;
  isPassed?: boolean; // For post-test: percentage > 65
  topicBreakdown: Record<AssessmentTopicId, { total: number; correct: number; percentage: number }>;
  status: 'in-progress' | 'completed';
}

export interface LearningPrerequisites {
  preTestCompleted: boolean;
  learningPathCompleted: boolean;
  completedLessonCount: number;
  totalLessonCount: number;
  knowledgeChecksPassed: boolean;
  mandatoryMissionsCompleted: boolean;
  ultimateChallengePassed: boolean;
}

export interface UserAssessmentState {
  preTestSetId: ExamSetId;
  postTestSetId: ExamSetId;
  preTestAttempt: ExamAttempt | null;
  postTestAttempt: ExamAttempt | null;
  completedLessonIds: string[];
  completedMissionIds: string[];
  ultimateChallengePassed: boolean;
}

const STORAGE_KEY = 'qkey_assessment_state_v2';

// Fisher-Yates shuffle
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Generate random permutation of [0, 1, 2, 3]
function generateOptionPermutation(): number[] {
  return shuffleArray([0, 1, 2, 3]);
}

// Select random set
function pickRandomSet(exclude?: ExamSetId): ExamSetId {
  const allSets: ExamSetId[] = ['set-a', 'set-b', 'set-c'];
  const pool = exclude ? allSets.filter((s) => s !== exclude) : allSets;
  return pool[Math.floor(Math.random() * pool.length)];
}

// Initial state creation
function createDefaultState(): UserAssessmentState {
  const preSet = pickRandomSet();
  const postSet = pickRandomSet(preSet);
  return {
    preTestSetId: preSet,
    postTestSetId: postSet,
    preTestAttempt: null,
    postTestAttempt: null,
    completedLessonIds: [
      // Pre-populate some baseline lessons so user can explore
      'l1-binary-foundations',
      'l1-otp-shannon',
      'l1-optical-telecom'
    ],
    completedMissionIds: ['m1-binary-explorer', 'm1-secret-message'],
    ultimateChallengePassed: false,
  };
}

// Load state from localStorage with validation
export function loadAssessmentState(): UserAssessmentState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const def = createDefaultState();
      saveAssessmentState(def);
      return def;
    }
    const parsed = JSON.parse(raw) as UserAssessmentState;
    if (!parsed.preTestSetId) parsed.preTestSetId = 'set-a';
    if (!parsed.postTestSetId || parsed.postTestSetId === parsed.preTestSetId) {
      parsed.postTestSetId = pickRandomSet(parsed.preTestSetId);
    }
    return parsed;
  } catch (err) {
    console.error('Failed to load assessment state from localStorage:', err);
    return createDefaultState();
  }
}

// Save state to localStorage
export function saveAssessmentState(state: UserAssessmentState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Failed to save assessment state to localStorage:', err);
  }
}

// Initialize a new exam attempt (or resume existing)
export function startOrResumeExamAttempt(
  type: 'pre-test' | 'post-test',
  forceRestart = false
): { attempt: ExamAttempt; questions: ExamQuestion[] } {
  const state = loadAssessmentState();
  const existingAttempt = type === 'pre-test' ? state.preTestAttempt : state.postTestAttempt;

  const setId = type === 'pre-test' ? state.preTestSetId : state.postTestSetId;
  const rawQuestions = getExamSet(setId);

  // If already in-progress and not forcing restart, resume
  if (existingAttempt && existingAttempt.status === 'in-progress' && !forceRestart) {
    return { attempt: existingAttempt, questions: rawQuestions };
  }

  // Create new shuffled order and option permutations
  const shuffledIds = shuffleArray(rawQuestions.map((q) => q.id));
  const optionPerms: Record<string, number[]> = {};
  rawQuestions.forEach((q) => {
    optionPerms[q.id] = generateOptionPermutation();
  });

  const newAttempt: ExamAttempt = {
    id: `attempt-${type}-${Date.now()}`,
    type,
    setId,
    startedAt: Date.now(),
    durationSeconds: 1200, // 20 minutes
    answers: {},
    shuffledQuestionIds: shuffledIds,
    optionPermutations: optionPerms,
    score: 0,
    totalQuestions: rawQuestions.length,
    percentage: 0,
    topicBreakdown: {
      'classical-binary': { total: 0, correct: 0, percentage: 0 },
      'cryptography-otp': { total: 0, correct: 0, percentage: 0 },
      'quantum-fundamentals': { total: 0, correct: 0, percentage: 0 },
      'photon-polarization': { total: 0, correct: 0, percentage: 0 },
      'bb84-protocol': { total: 0, correct: 0, percentage: 0 },
      'sifting-qber': { total: 0, correct: 0, percentage: 0 },
    },
    status: 'in-progress',
  };

  if (type === 'pre-test') {
    state.preTestAttempt = newAttempt;
  } else {
    state.postTestAttempt = newAttempt;
  }
  saveAssessmentState(state);

  return { attempt: newAttempt, questions: rawQuestions };
}

// Record an answer during an exam
export function recordExamAnswer(
  type: 'pre-test' | 'post-test',
  questionId: string,
  originalOptionIndex: number
): ExamAttempt | null {
  const state = loadAssessmentState();
  const attempt = type === 'pre-test' ? state.preTestAttempt : state.postTestAttempt;
  if (!attempt || attempt.status !== 'in-progress') return null;

  attempt.answers[questionId] = originalOptionIndex;
  saveAssessmentState(state);
  return attempt;
}

// Compute score & submit an exam attempt
export function submitExamAttempt(
  type: 'pre-test' | 'post-test'
): { attempt: ExamAttempt; improvement?: number } | null {
  const state = loadAssessmentState();
  const attempt = type === 'pre-test' ? state.preTestAttempt : state.postTestAttempt;
  if (!attempt) return null;

  const setId = attempt.setId;
  const questions = getExamSet(setId);
  const questionMap = new Map(questions.map((q) => [q.id, q]));

  let correctCount = 0;
  const topicStats: Record<AssessmentTopicId, { total: number; correct: number; percentage: number }> = {
    'classical-binary': { total: 0, correct: 0, percentage: 0 },
    'cryptography-otp': { total: 0, correct: 0, percentage: 0 },
    'quantum-fundamentals': { total: 0, correct: 0, percentage: 0 },
    'photon-polarization': { total: 0, correct: 0, percentage: 0 },
    'bb84-protocol': { total: 0, correct: 0, percentage: 0 },
    'sifting-qber': { total: 0, correct: 0, percentage: 0 },
  };

  questions.forEach((q) => {
    topicStats[q.topicId].total += 1;
    const userAnswer = attempt.answers[q.id];
    if (userAnswer !== undefined && userAnswer === q.correctAnswerIndex) {
      correctCount += 1;
      topicStats[q.topicId].correct += 1;
    }
  });

  // Calculate percentages for topics
  (Object.keys(topicStats) as AssessmentTopicId[]).forEach((tId) => {
    const s = topicStats[tId];
    s.percentage = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
  });

  const percentage = Math.round((correctCount / questions.length) * 100);
  const isPassed = type === 'post-test' ? percentage > 65 : undefined; // Strictly greater than 65%

  attempt.score = correctCount;
  attempt.totalQuestions = questions.length;
  attempt.percentage = percentage;
  attempt.isPassed = isPassed;
  attempt.topicBreakdown = topicStats;
  attempt.submittedAt = Date.now();
  attempt.status = 'completed';

  saveAssessmentState(state);

  let improvement: number | undefined;
  if (type === 'post-test' && state.preTestAttempt && state.preTestAttempt.status === 'completed') {
    improvement = attempt.percentage - state.preTestAttempt.percentage;
  }

  return { attempt, improvement };
}

// Reset / retake an exam
export function resetExamAttempt(type: 'pre-test' | 'post-test'): void {
  const state = loadAssessmentState();
  if (type === 'pre-test') {
    state.preTestAttempt = null;
  } else {
    state.postTestAttempt = null;
  }
  saveAssessmentState(state);
}

// Check learning prerequisites for Post-test
export function checkLearningPrerequisites(): LearningPrerequisites {
  const state = loadAssessmentState();
  const preTestCompleted = state.preTestAttempt?.status === 'completed';
  const completedLessonCount = state.completedLessonIds.length;
  const totalLessonCount = 22; // All 22 curriculum lessons
  const learningPathCompleted = completedLessonCount >= 10; // At least Level 1 & 2 completed
  const knowledgeChecksPassed = completedLessonCount >= 10;
  const mandatoryMissionsCompleted = state.completedMissionIds.length >= 2;
  const ultimateChallengePassed = state.ultimateChallengePassed;

  return {
    preTestCompleted,
    learningPathCompleted,
    completedLessonCount,
    totalLessonCount,
    knowledgeChecksPassed,
    mandatoryMissionsCompleted,
    ultimateChallengePassed,
  };
}

// Mark lesson completed
export function markLessonCompleted(lessonId: string): void {
  const state = loadAssessmentState();
  if (!state.completedLessonIds.includes(lessonId)) {
    state.completedLessonIds.push(lessonId);
    saveAssessmentState(state);
  }
}

// Mark all lessons completed (for dev/eval/demo)
export function markAllLessonsCompleted(): void {
  const state = loadAssessmentState();
  const allIds = [
    'l1-binary-foundations', 'l1-otp-shannon', 'l1-optical-telecom', 'l1-qubit-vs-bit', 'l1-mub-intro',
    'l2-photon-nature', 'l2-linear-polarization', 'l2-quantum-superposition', 'l2-projective-measurement',
    'l2-no-cloning', 'l2-polarizing-beam-splitters', 'l2-spad-detectors', 'l2-quantum-channel-fiber',
    'l3-bb84-workflow', 'l3-quantum-transmission-stage', 'l3-basis-sifting-mechanics', 'l3-intercept-resend-math',
    'l3-qber-calculation', 'l3-shor-preskill-proof', 'l3-error-correction-cascade', 'l3-privacy-amplification-hash',
    'l3-decoy-state-protocol'
  ];
  state.completedLessonIds = allIds;
  state.completedMissionIds = ['m1-binary-explorer', 'm1-secret-message', 'm2-photon-polarization', 'm3-find-eve'];
  state.ultimateChallengePassed = true;
  saveAssessmentState(state);
}

// Mark mission completed
export function markMissionCompleted(missionId: string): void {
  const state = loadAssessmentState();
  if (!state.completedMissionIds.includes(missionId)) {
    state.completedMissionIds.push(missionId);
    saveAssessmentState(state);
  }
}

// Mark ultimate challenge passed
export function markUltimateChallengePassed(): void {
  const state = loadAssessmentState();
  state.ultimateChallengePassed = true;
  saveAssessmentState(state);
}

// Check Certificate Eligibility
// Requirements:
// 1. Pre-test completed
// 2. Learning Path completed
// 3. Required Knowledge Checks passed
// 4. Mandatory Missions completed
// 5. Ultimate BB84 Challenge passed
// 6. Post-test score strictly greater than 65% (> 65%)
export function checkCertificateEligibility(): {
  isEligible: boolean;
  criteria: {
    preTestCompleted: boolean;
    learningPathCompleted: boolean;
    knowledgeChecksPassed: boolean;
    mandatoryMissionsCompleted: boolean;
    ultimateChallengePassed: boolean;
    postTestScoreStrictlyAbove65: boolean;
  };
  postTestScore: number | null;
  scoreImprovement: number | null;
} {
  const state = loadAssessmentState();
  const prereqs = checkLearningPrerequisites();
  const postAttempt = state.postTestAttempt;

  const postTestScore = postAttempt && postAttempt.status === 'completed' ? postAttempt.percentage : null;
  const postTestScoreStrictlyAbove65 = postTestScore !== null && postTestScore > 65; // Strictly > 65%

  let scoreImprovement: number | null = null;
  if (postTestScore !== null && state.preTestAttempt && state.preTestAttempt.status === 'completed') {
    scoreImprovement = postTestScore - state.preTestAttempt.percentage;
  }

  const criteria = {
    preTestCompleted: prereqs.preTestCompleted,
    learningPathCompleted: prereqs.learningPathCompleted,
    knowledgeChecksPassed: prereqs.knowledgeChecksPassed,
    mandatoryMissionsCompleted: prereqs.mandatoryMissionsCompleted,
    ultimateChallengePassed: prereqs.ultimateChallengePassed,
    postTestScoreStrictlyAbove65,
  };

  const isEligible = Object.values(criteria).every(Boolean);

  return {
    isEligible,
    criteria,
    postTestScore,
    scoreImprovement,
  };
}
