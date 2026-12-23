import React, { useState } from 'react';
import { 
  Search, 
  Award, 
  CheckCircle2, 
  XCircle, 
  Calendar, 
  User, 
  Hash, 
  Sparkles
} from 'lucide-react';
import { UserCertificate } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { loadAssessmentState, checkCertificateEligibility } from '../services/assessmentStore';

interface CertificateVerificationViewProps {
  onOpenAi: () => void;
}

export const CertificateVerificationView: React.FC<CertificateVerificationViewProps> = ({
  onOpenAi,
}) => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [queryId, setQueryId] = useState('');
  const [searched, setSearched] = useState(false);
  const [certificateRecord, setCertificateRecord] = useState<UserCertificate | null>(null);

  const institutionalSampleEn: UserCertificate = {
    certificateId: 'QK-DEMO-BB84',
    recipientName: 'Dr. Evelyn Vance',
    issueDate: 'October 14, 2025',
    postTestScore: 93,
    isEligible: true,
    status: 'Verified',
    verifiedBy: 'Q-KEY Cryptographic Certificate Authority',
  };

  const institutionalSampleTh: UserCertificate = {
    certificateId: 'QK-DEMO-BB84',
    recipientName: 'ดร. เอฟเวลิน แวนซ์ (Dr. Evelyn Vance)',
    issueDate: '14 ตุลาคม 2025',
    postTestScore: 93,
    isEligible: true,
    status: 'Verified',
    verifiedBy: 'สถาบันรับรองวิทยาการรหัสลับ Q-KEY (Q-KEY Cryptographic CA)',
  };

  const institutionalSample = language === 'th' ? institutionalSampleTh : institutionalSampleEn;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const clean = queryId.trim().toUpperCase();

    if (clean === 'QK-DEMO-BB84' || clean === 'DEMO') {
      setCertificateRecord(institutionalSample);
    } else if (clean === 'QK-STUDENT' || clean === 'QK-STUDENT-POST' || clean === 'QK-CERT') {
      const state = loadAssessmentState();
      const cert = checkCertificateEligibility();
      if (cert.isEligible && state.postTestAttempt) {
        setCertificateRecord({
          certificateId: 'QK-STUDENT-POST',
          recipientName:
            user?.displayName ||
            (language === 'th'
              ? 'นักเรียนผู้สำเร็จหลักสูตร Q-KEY'
              : 'Certified Quantum Cryptography Scholar'),
          issueDate: new Date(state.postTestAttempt.submittedAt || Date.now()).toLocaleDateString(),
          postTestScore: state.postTestAttempt.percentage,
          isEligible: true,
          status: 'Verified',
          verifiedBy: language === 'th' ? 'สถาบันรับรองวิทยาการรหัสลับ Q-KEY (Q-KEY Cryptographic CA)' : 'Q-KEY Cryptographic Certificate Authority',
        });
      } else {
        setCertificateRecord(null);
      }
    } else {
      setCertificateRecord(null);
    }
  };

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="text-xs font-mono text-cyan-400 mb-1">
            {t('cert.kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            {t('cert.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('cert.desc')}
          </p>
        </div>

        <button
          onClick={onOpenAi}
          className="px-3.5 py-2 rounded-lg bg-purple-950/70 hover:bg-purple-900 text-purple-200 border border-purple-500/30 text-xs font-medium flex items-center gap-1.5 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>{t('cert.ask_cred_ai')}</span>
        </button>
      </div>

      {/* Verification Query Card */}
      <div className="max-w-2xl mx-auto bg-[#111A2E] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
        <form onSubmit={handleSearch} className="space-y-4">
          <div>
            <label className="text-xs font-mono text-slate-300 block mb-2">
              {t('cert.input_label')}
            </label>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={queryId}
                  onChange={(e) => setQueryId(e.target.value)}
                  placeholder={t('cert.input_placeholder')}
                  className="w-full bg-[#0A0F1F] border border-slate-700 rounded-lg pl-9 pr-3 py-2.5 text-xs text-white placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs font-mono shrink-0 transition-colors"
              >
                {t('cert.verify_btn')}
              </button>
            </div>
            <p className="text-[11px] text-slate-500 font-mono mt-1.5">
              {t('cert.demo_hint')}{' '}
              <span className="text-cyan-400 cursor-pointer" onClick={() => setQueryId('QK-DEMO-BB84')}>
                QK-DEMO-BB84
              </span>
            </p>
          </div>
        </form>

        {/* Verification Result Display */}
        {searched && (
          <div className="pt-4 border-t border-slate-800">
            {certificateRecord ? (
              <div className="p-6 rounded-xl bg-gradient-to-b from-[#0D1528] to-[#0A0F1F] border border-emerald-500/40 space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-xs font-bold text-emerald-300 font-mono">
                      {t('cert.authentic_badge')}
                    </span>
                  </div>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-500/30">
                    {t('cert.status_prefix')} {certificateRecord.status}
                  </span>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs border-b border-slate-800/80 pb-2">
                    <span className="text-slate-400 font-mono flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-cyan-400" /> {t('cert.recipient_label')}
                    </span>
                    <span className="text-sm font-bold text-white">
                      {certificateRecord.recipientName}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs border-b border-slate-800/80 pb-2">
                    <span className="text-slate-400 font-mono flex items-center gap-1.5">
                      <Hash className="w-3.5 h-3.5 text-purple-400" /> {t('cert.cert_id_label')}
                    </span>
                    <span className="text-xs font-mono text-cyan-300">
                      {certificateRecord.certificateId}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs border-b border-slate-800/80 pb-2">
                    <span className="text-slate-400 font-mono flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-sky-400" /> {t('cert.issue_date_label')}
                    </span>
                    <span className="text-xs text-slate-200">
                      {certificateRecord.issueDate}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs border-b border-slate-800/80 pb-2">
                    <span className="text-slate-400 font-mono flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-amber-400" /> {t('cert.score_label')}
                    </span>
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      {certificateRecord.postTestScore}% {t('cert.passing_note')}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1 text-[11px] font-mono text-slate-500">
                    <span>{t('cert.verified_by_label')}</span>
                    <span>{certificateRecord.verifiedBy}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-xl bg-rose-950/20 border border-rose-500/30 text-center space-y-2">
                <XCircle className="w-6 h-6 text-rose-400 mx-auto" />
                <h4 className="text-sm font-bold text-white">{t('cert.not_found_title')}</h4>
                <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                  {language === 'th' ? 'รหัสค้นหา' : 'The query'}{' '}
                  <span className="font-mono text-rose-300">"{queryId}"</span>{' '}
                  {t('cert.not_found_desc')}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
};
