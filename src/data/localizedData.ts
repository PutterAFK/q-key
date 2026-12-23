import { Language } from '../context/LanguageContext';
import { LESSONS, CURRICULUM_LEVELS } from './curriculumData';
import { THAI_LESSONS } from './curriculumData.th';
import { MISSIONS } from './missionsData';
import { THAI_MISSIONS } from './missionsData.th';
import { CASE_STUDIES } from './caseStudiesData';
import { THAI_CASE_STUDIES } from './caseStudiesData.th';
import { RESEARCH_DOCUMENTS } from './researchData';
import { THAI_RESEARCH_DOCUMENTS } from './researchData.th';
import { PRE_TEST_QUESTIONS, POST_TEST_QUESTIONS } from './assessmentData';
import { THAI_PRE_TEST_QUESTIONS, THAI_POST_TEST_QUESTIONS } from './assessmentData.th';
import { LessonContent, Mission, CaseStudy, ResearchDocument, QuizQuestion } from '../types';

export const THAI_CURRICULUM_LEVELS = [
  {
    level: 1,
    title: 'คอมพิวเตอร์และการสื่อสารแบบคลาสสิก (Classical Computing & Communication)',
    subtitle: 'รากฐานของบิต การส่งข้อมูลฐานสอง ตัวกลางใยแก้วนำแสง และทฤษฎีการเข้ารหัสลับแบบสมมาตร',
    badge: 'ระดับที่ 1: รากฐานคลาสสิก',
    color: '#38BDF8',
  },
  {
    level: 2,
    title: 'รากฐานควอนตัมสำหรับ BB84 (Quantum Fundamentals for BB84)',
    subtitle: 'หลักการฟิสิกส์ควอนตัมเบื้องหลัง QKD: โฟตอน, โพลาไรเซชันเชิงเส้น, ซูเปอร์โพซิชัน, ฐานการวัด และทฤษฎีบทห้ามโคลน',
    badge: 'ระดับที่ 2: กลศาสตร์ควอนตัม',
    color: '#00E5FF',
  },
  {
    level: 3,
    title: 'QKD และโพรโทคอล BB84 (QKD & BB84 Protocol)',
    subtitle: 'กระบวนการสร้างกุญแจลับควอนตัมทีละขั้น พลวัตระหว่าง Alice-Bob-Eve การร่อนคัดแยกบิต การคำนวณ QBER และการขยายความเป็นส่วนตัว',
    badge: 'ระดับที่ 3: โพรโทคอลวิทยาการรหัสลับ',
    color: '#A855F7',
  },
];

// Helper Maps for O(1) Lookups
const thaiLessonMap = new Map<string, LessonContent>(THAI_LESSONS.map((l) => [l.id, l]));
const enLessonMap = new Map<string, LessonContent>(LESSONS.map((l) => [l.id, l]));

const thaiMissionMap = new Map<string, Mission>(THAI_MISSIONS.map((m) => [m.id, m]));
const enMissionMap = new Map<string, Mission>(MISSIONS.map((m) => [m.id, m]));

const thaiCaseStudyMap = new Map<string, CaseStudy>(THAI_CASE_STUDIES.map((c) => [c.id, c]));
const enCaseStudyMap = new Map<string, CaseStudy>(CASE_STUDIES.map((c) => [c.id, c]));

const thaiResearchMap = new Map<string, ResearchDocument>(THAI_RESEARCH_DOCUMENTS.map((r) => [r.id, r]));
const enResearchMap = new Map<string, ResearchDocument>(RESEARCH_DOCUMENTS.map((r) => [r.id, r]));

// Curriculum Levels
export function getCurriculumLevels(lang: Language) {
  return lang === 'th' ? THAI_CURRICULUM_LEVELS : CURRICULUM_LEVELS;
}

// Lessons
export function getLocalizedLessons(lang: Language): LessonContent[] {
  return lang === 'th' ? THAI_LESSONS : LESSONS;
}

export function getLocalizedLesson(lesson: LessonContent | string, lang: Language): LessonContent {
  const id = typeof lesson === 'string' ? lesson : lesson.id;
  if (lang === 'th') {
    const thai = thaiLessonMap.get(id);
    if (thai) return thai;
  }
  return enLessonMap.get(id) || (typeof lesson === 'object' ? lesson : LESSONS[0]);
}

// Missions
export function getLocalizedMissions(lang: Language): Mission[] {
  return lang === 'th' ? THAI_MISSIONS : MISSIONS;
}

export function getLocalizedMission(mission: Mission | string, lang: Language): Mission {
  const id = typeof mission === 'string' ? mission : mission.id;
  if (lang === 'th') {
    const thai = thaiMissionMap.get(id);
    if (thai) {
      // Preserve dynamic runtime state like isUnlocked / isCompleted if passed as object
      if (typeof mission === 'object') {
        return {
          ...thai,
          isUnlocked: mission.isUnlocked,
          isCompleted: mission.isCompleted,
        };
      }
      return thai;
    }
  }
  const en = enMissionMap.get(id);
  if (en && typeof mission === 'object') {
    return {
      ...en,
      isUnlocked: mission.isUnlocked,
      isCompleted: mission.isCompleted,
    };
  }
  return en || (typeof mission === 'object' ? mission : MISSIONS[0]);
}

// Assessment Questions
export function getLocalizedQuestions(section: 'pre-test' | 'post-test', lang: Language): QuizQuestion[] {
  if (lang === 'th') {
    return section === 'pre-test' ? THAI_PRE_TEST_QUESTIONS : THAI_POST_TEST_QUESTIONS;
  }
  return section === 'pre-test' ? PRE_TEST_QUESTIONS : POST_TEST_QUESTIONS;
}

// Case Studies
export function getLocalizedCaseStudies(lang: Language): CaseStudy[] {
  return lang === 'th' ? THAI_CASE_STUDIES : CASE_STUDIES;
}

export function getLocalizedCaseStudy(caseStudy: CaseStudy | string, lang: Language): CaseStudy {
  const id = typeof caseStudy === 'string' ? caseStudy : caseStudy.id;
  if (lang === 'th') {
    const thai = thaiCaseStudyMap.get(id);
    if (thai) return thai;
  }
  return enCaseStudyMap.get(id) || (typeof caseStudy === 'object' ? caseStudy : CASE_STUDIES[0]);
}

// Research Documents
export function getLocalizedResearch(lang: Language): ResearchDocument[] {
  return lang === 'th' ? THAI_RESEARCH_DOCUMENTS : RESEARCH_DOCUMENTS;
}

export function getLocalizedResearchDoc(doc: ResearchDocument | string, lang: Language): ResearchDocument {
  const id = typeof doc === 'string' ? doc : doc.id;
  if (lang === 'th') {
    const thai = thaiResearchMap.get(id);
    if (thai) return thai;
  }
  return enResearchMap.get(id) || (typeof doc === 'object' ? doc : RESEARCH_DOCUMENTS[0]);
}
