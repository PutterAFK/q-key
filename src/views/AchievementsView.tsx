import React from 'react';
import { 
  Award, 
  CheckCircle2, 
  Lock, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  Printer,
  Copy,
  Check
} from 'lucide-react';
import { NavigationPage } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { checkCertificateEligibility } from '../services/assessmentStore';

interface AchievementsViewProps {
  postTestScore?: number | null;
  onNavigate: (page: NavigationPage) => void;
  onOpenAi: () => void;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  category: 'Physics' | 'Cryptography' | 'Missions' | 'Research';
  earned: boolean;
  earnedDate?: string;
  iconName: string;
}

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  postTestScore = null,
  onNavigate,
  onOpenAi,
}) => {
  const { t, language } = useLanguage();
  const { user, openLoginModal } = useAuth();
  const [copiedId, setCopiedId] = React.useState(false);

  const certificateId = 'QK-STUDENT-POST';
  const recipientDisplay =
    user?.displayName ||
    (language === 'th' ? 'ยังไม่ได้ระบุชื่อผู้เรียน' : 'Learner Name Not Set');

  const handleCopyCertId = () => {
    navigator.clipboard?.writeText(certificateId).catch(() => {});
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const handlePrintCertificate = () => {
    window.print();
  };
  const certEligibility = checkCertificateEligibility();
  const effectivePostTestScore = postTestScore ?? certEligibility.postTestScore;
  const isPostTestPassed = effectivePostTestScore !== null && effectivePostTestScore > 65;

  const badgesEn: Badge[] = [
    {
      id: 'b-shannon',
      name: 'Shannon Cipher Initiate',
      description: 'Demonstrated One-Time Pad bitwise XOR encryption and perfect secrecy conditions.',
      category: 'Cryptography',
      earned: true,
      earnedDate: 'Completed',
      iconName: 'Lock',
    },
    {
      id: 'b-polarization',
      name: 'Photon Modulator',
      description: 'Mastered linear polarization states (0°, 90°, 45°, 135°) and conjugate bases.',
      category: 'Physics',
      earned: true,
      earnedDate: 'Completed',
      iconName: 'Atom',
    },
    {
      id: 'b-no-cloning',
      name: 'No-Cloning Defender',
      description: 'Analyzed the Wootters-Zurek theorem preventing passive quantum wiretapping.',
      category: 'Physics',
      earned: false,
      iconName: 'Shield',
    },
    {
      id: 'b-eve-buster',
      name: 'QBER Sentry',
      description: 'Detected an intercept-resend eavesdropper causing an error rate above 11.0%.',
      category: 'Missions',
      earned: false,
      iconName: 'Zap',
    },
    {
      id: 'b-tokyo-analyst',
      name: 'Metropolitan Network Analyst',
      description: 'Reviewed field reports and multi-vendor optical architectures from Tokyo QKD.',
      category: 'Research',
      earned: false,
      iconName: 'Globe',
    },
    {
      id: 'b-post-master',
      name: 'Quantum Key Master',
      description: 'Scored >65% on the comprehensive Post-test assessment.',
      category: 'Missions',
      earned: isPostTestPassed,
      earnedDate: isPostTestPassed ? 'Verified' : undefined,
      iconName: 'Award',
    },
  ];

  const badgesTh: Badge[] = [
    {
      id: 'b-shannon',
      name: 'ผู้เริ่มเรียนรหัสลับของ Shannon',
      description: 'สาธิตการเข้ารหัสบิต XOR ด้วย One-Time Pad และเงื่อนไขความปลอดภัยสมบูรณ์แบบ',
      category: 'Cryptography',
      earned: true,
      earnedDate: 'สำเร็จแล้ว',
      iconName: 'Lock',
    },
    {
      id: 'b-polarization',
      name: 'ผู้ควบคุมโพลาไรเซชันของโฟตอน',
      description: 'เชี่ยวชาญสถานะโพลาไรเซชันเชิงเส้น (0°, 90°, 45°, 135°) และคู่ฐานคอนจูเกต',
      category: 'Physics',
      earned: true,
      earnedDate: 'สำเร็จแล้ว',
      iconName: 'Atom',
    },
    {
      id: 'b-no-cloning',
      name: 'ผู้พิทักษ์ทฤษฎีบทห้ามโคลน',
      description: 'วิเคราะห์ทฤษฎีบท Wootters-Zurek ที่ป้องกันการดักฟังแบบพาสซีฟในระบบควอนตัม',
      category: 'Physics',
      earned: false,
      iconName: 'Shield',
    },
    {
      id: 'b-eve-buster',
      name: 'ผู้ตรวจจับ QBER',
      description: 'ตรวจจับการดักฟังแบบ Intercept-resend ที่ทำให้อัตราความผิดพลาดสูงเกิน 11.0%',
      category: 'Missions',
      earned: false,
      iconName: 'Zap',
    },
    {
      id: 'b-tokyo-analyst',
      name: 'นักวิเคราะห์เครือข่ายมหานคร',
      description: 'ศึกษารายงานภาคสนามและสถาปัตยกรรมทางแสงจากเครือข่าย Tokyo QKD',
      category: 'Research',
      earned: false,
      iconName: 'Globe',
    },
    {
      id: 'b-post-master',
      name: 'ปรมาจารย์กุญแจควอนตัม',
      description: 'ทำคะแนนได้มากกว่า 65% ในแบบประเมินความรู้รวบยอด Post-Test',
      category: 'Missions',
      earned: isPostTestPassed,
      earnedDate: isPostTestPassed ? 'ผ่านการยืนยัน' : undefined,
      iconName: 'Award',
    },
  ];

  const badges = language === 'th' ? badgesTh : badgesEn;

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 mb-1">
            {t('ach.kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('ach.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('ach.desc')}
          </p>
        </div>

        <button
          onClick={onOpenAi}
          className="px-3.5 py-2 rounded-lg bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>{t('ach.ask_advisor')}</span>
        </button>
      </div>

      {/* Top Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-mono">
        <div className="p-4 rounded-xl bg-[#111A2E] border border-slate-800">
          <div className="text-[10px] text-slate-400">{t('ach.total_points')}</div>
          <div className="text-2xl font-bold text-cyan-300 mt-1">205 XP</div>
          <div className="text-[10px] text-slate-500 mt-0.5">{t('ach.calc_missions')}</div>
        </div>

        <div className="p-4 rounded-xl bg-[#111A2E] border border-slate-800">
          <div className="text-[10px] text-slate-400">{t('ach.missions_done')}</div>
          <div className="text-2xl font-bold text-white mt-1">2 / 15</div>
          <div className="text-[10px] text-slate-500 mt-0.5">{t('ach.level1_progress')}</div>
        </div>

        <div className="p-4 rounded-xl bg-[#111A2E] border border-slate-800">
          <div className="text-[10px] text-slate-400">{t('ach.post_score')}</div>
          <div className={`text-2xl font-bold mt-1 ${
            postTestScore === null ? 'text-slate-400' : isPostTestPassed ? 'text-emerald-400' : 'text-rose-400'
          }`}>
            {postTestScore !== null ? `${postTestScore}%` : t('ach.not_taken')}
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">{t('ach.requires_65')}</div>
        </div>

        <div className="p-4 rounded-xl bg-[#111A2E] border border-slate-800">
          <div className="text-[10px] text-slate-400">{t('ach.badges_unlocked')}</div>
          <div className="text-2xl font-bold text-purple-300 mt-1">
            {badges.filter((b) => b.earned).length} / {badges.length}
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">{t('ach.accomplishments')}</div>
        </div>
      </div>

      {/* Official Certificate Qualification Panel */}
      <div className={`p-6 sm:p-8 rounded-xl border space-y-4 ${
        isPostTestPassed
          ? 'bg-gradient-to-r from-cyan-950/40 via-[#111A2E] to-purple-950/40 border-cyan-400/50'
          : 'bg-[#111A2E] border-slate-800'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-mono text-cyan-400 flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              {t('ach.cert_status_title')}
            </div>
            <h2 className="text-xl font-bold text-white leading-snug">
              {t('ach.cert_name')}
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              {t('ach.cert_desc')}
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-2 text-xs">
              <span className="text-slate-400 font-mono">
                {language === 'th' ? 'ชื่อบนใบประกาศนียบัตร:' : 'Certificate recipient:'}
              </span>
              {user ? (
                <button
                  onClick={openLoginModal}
                  className="font-semibold text-cyan-300 hover:text-cyan-200 underline underline-offset-2"
                >
                  {user.displayName}
                </button>
              ) : (
                <button
                  onClick={openLoginModal}
                  className="px-2.5 py-0.5 rounded bg-cyan-950/70 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/70 font-medium transition-colors"
                >
                  {language === 'th' ? 'เข้าสู่ระบบเพื่อระบุชื่อ' : 'Sign in to set name'}
                </button>
              )}
            </div>
          </div>

          <div className="shrink-0 text-right">
            <span className={`px-3 py-1.5 rounded-md text-xs font-bold font-mono border ${
              isPostTestPassed
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500'
                : 'bg-slate-900 text-slate-400 border-slate-800'
            }`}>
              {isPostTestPassed ? t('ach.eligible_badge') : t('ach.pending_badge')}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 text-xs">
          <div className="space-y-1">
            <div className="text-slate-400">{t('ach.req1_title')}</div>
            <div className="text-slate-300 flex items-center gap-1 font-medium">
              {certEligibility.criteria.learningPathCompleted ? (
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                </span>
              ) : (
                <span className="text-amber-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> {t('ach.req1_status')}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-slate-400">{t('ach.req2_title')}</div>
            <div className="text-slate-300 flex items-center gap-1 font-medium">
              {certEligibility.criteria.mandatoryMissionsCompleted ? (
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </span>
              ) : (
                <span className="text-amber-400 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-amber-400" /> {t('ach.req2_status')}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-slate-400">{t('ach.req3_title')}</div>
            <div className="text-slate-300 flex items-center gap-1 font-medium">
              {isPostTestPassed ? (
                <span className="text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {t('ach.passed_score')} ({effectivePostTestScore}%)
                </span>
              ) : (
                <span className="text-rose-400 flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" /> {t('ach.pending_score')} ({effectivePostTestScore !== null ? `${effectivePostTestScore}%` : t('ach.not_taken')})
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => onNavigate('assessment')}
            className="px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 text-xs font-bold flex items-center gap-1.5 transition-colors"
          >
            <span>{t('ach.take_post_btn')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onNavigate('certificate-verification')}
            className="px-4 py-2 rounded-lg bg-[#0A0F1F] hover:bg-slate-800 text-slate-300 text-xs border border-slate-700 transition-colors"
          >
            {t('ach.public_reg_btn')}
          </button>
          <button
            onClick={handlePrintCertificate}
            className="px-4 py-2 rounded-lg bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>{language === 'th' ? 'พิมพ์ / บันทึก PDF' : 'Print / Save PDF'}</span>
          </button>
        </div>
      </div>

      {/* Printable Certificate Preview Card */}
      <div
        id="qkey-printable-certificate"
        className="relative overflow-hidden rounded-2xl border-2 border-cyan-400/50 bg-gradient-to-br from-[#0D1528] via-[#0A0F1F] to-[#13102A] p-8 sm:p-10 text-center space-y-5 shadow-[0_0_40px_rgba(0,229,255,0.1)]"
      >
        <div className="absolute inset-0 quantum-grid opacity-50 pointer-events-none" />
        <div className="relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-[11px] font-mono text-cyan-300 uppercase tracking-widest">
            <Award className="w-3.5 h-3.5" />
            <span>Q-KEY Official Certificate</span>
          </div>

          <div className="space-y-1">
            <p className="text-xs text-slate-400 font-mono">
              {language === 'th' ? 'ขอมอบใบประกาศนียบัตรฉบับนี้ให้แก่' : 'This certifies that'}
            </p>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-white to-purple-300">
              {recipientDisplay}
            </h3>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            {language === 'th'
              ? 'ได้ศึกษาหลักสูตรและปฏิบัติการจำลองการแจกจ่ายกุญแจควอนตัม (QKD) โปรโตคอล BB84 บนแพลตฟอร์ม Q-KEY'
              : 'has completed the Quantum Key Distribution (QKD) & BB84 Protocol learning pathway on the Q-KEY Platform.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs font-mono">
            <span className="px-3 py-1 rounded-md bg-slate-900/90 border border-slate-700 text-slate-300">
              ID: <strong className="text-cyan-300">{certificateId}</strong>
            </span>
            <button
              onClick={handleCopyCertId}
              className="px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 flex items-center gap-1 transition-colors print:hidden"
            >
              {copiedId ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedId ? (language === 'th' ? 'คัดลอกแล้ว' : 'Copied') : (language === 'th' ? 'คัดลอกรหัส' : 'Copy ID')}</span>
            </button>
            <span className="px-3 py-1 rounded-md bg-slate-900/90 border border-slate-700 text-slate-300">
              {language === 'th' ? 'คะแนน Post-Test:' : 'Post-Test Score:'}{' '}
              <strong className={isPostTestPassed ? 'text-emerald-400' : 'text-amber-400'}>
                {effectivePostTestScore !== null ? `${effectivePostTestScore}%` : (language === 'th' ? 'ยังไม่ได้สอบ' : 'Pending')}
              </strong>
            </span>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <Award className="w-4 h-4 text-purple-400" />
          {t('ach.badges_section_title')}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`p-5 rounded-xl border space-y-3 transition-all ${
                badge.earned
                  ? 'bg-[#152238] border-cyan-500/40 text-white shadow-[0_0_12px_rgba(0,229,255,0.1)]'
                  : 'bg-[#111A2E] border-slate-800 text-slate-400 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase text-cyan-400">
                  {badge.category}
                </span>
                {badge.earned ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Lock className="w-4 h-4 text-slate-600" />
                )}
              </div>

              <div>
                <h4 className="text-sm font-bold text-white leading-snug">{badge.name}</h4>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                  {badge.description}
                </p>
              </div>

              <div className="text-[10px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
                {t('ach.status_label')} {badge.earned ? badge.earnedDate : t('ach.prereq_locked')}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
