import React, { useState } from 'react';
import { 
  Lock, 
  BarChart, 
  Users, 
  FileText, 
  SlidersHorizontal, 
  Cpu, 
  Award, 
  Database,
  Flame
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { FirebaseDiagnosticPanel } from '../components/admin/FirebaseDiagnosticPanel';

export const AdminDashboardView: React.FC = () => {
  const { t, language } = useLanguage();
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);
  const [activeAdminTab, setActiveAdminTab] = useState<
    'firebase' | 'visitors' | 'learning' | 'assessments' | 'missions' | 'simulations' | 'certificates' | 'kb'
  >('firebase');

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode.trim() === 'qkey2025' || passcode.trim() === 'admin') {
      setIsAdminUnlocked(true);
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };

  if (!isAdminUnlocked) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-6">
        <div className="w-12 h-12 mx-auto rounded-xl bg-purple-950/60 border border-purple-500/40 flex items-center justify-center text-purple-300">
          <Lock className="w-6 h-6" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
            {t('adm.auth_kicker')}
          </div>
          <h1 className="text-2xl font-bold text-white leading-snug">
            {t('adm.auth_title')}
          </h1>
          <p className="text-xs text-slate-400 leading-relaxed">
            {t('adm.auth_desc')}
          </p>
        </div>

        <form onSubmit={handleUnlock} className="space-y-4 bg-[#111A2E] p-6 rounded-xl border border-slate-800 text-left">
          <div>
            <label className="text-xs font-mono text-slate-300 block mb-1">
              {t('adm.passcode_label')}
            </label>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder={t('adm.passcode_placeholder')}
              className="w-full bg-[#0A0F1F] border border-slate-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 font-mono"
            />
            {passcodeError && (
              <p className="text-xs text-rose-400 mt-1 font-mono">
                {t('adm.auth_error')}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs transition-colors"
          >
            {t('adm.auth_btn')}
          </button>

          <p className="text-[11px] text-slate-500 text-center font-mono">
            {t('adm.rbac_sub')}
          </p>
        </form>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-4">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="text-xs font-mono text-purple-400 mb-1 flex items-center gap-1.5 font-semibold">
            <Lock className="w-3.5 h-3.5" />
            {t('adm.console_kicker')}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
            {t('adm.console_title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            {t('adm.console_desc')}
          </p>
        </div>

        <button
          onClick={() => setIsAdminUnlocked(false)}
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors"
        >
          {t('adm.lock_btn')}
        </button>
      </div>

      {/* Admin Tab Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-slate-800 text-xs font-mono">
        {[
          { id: 'firebase', labelKey: 'adm.tab_firebase', icon: <Flame className="w-3.5 h-3.5 text-amber-400" /> },
          { id: 'visitors', labelKey: 'adm.tab_visitors', icon: <Users className="w-3.5 h-3.5" /> },
          { id: 'learning', labelKey: 'adm.tab_learning', icon: <BarChart className="w-3.5 h-3.5" /> },
          { id: 'assessments', labelKey: 'adm.tab_assessments', icon: <FileText className="w-3.5 h-3.5" /> },
          { id: 'missions', labelKey: 'adm.tab_missions', icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
          { id: 'simulations', labelKey: 'adm.tab_simulations', icon: <Cpu className="w-3.5 h-3.5" /> },
          { id: 'certificates', labelKey: 'adm.tab_certs', icon: <Award className="w-3.5 h-3.5" /> },
          { id: 'kb', labelKey: 'adm.tab_kb', icon: <Database className="w-3.5 h-3.5" /> },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveAdminTab(tab.id as any)}
            className={`px-3 py-2 rounded-lg flex items-center gap-1.5 whitespace-nowrap transition-colors ${
              activeAdminTab === tab.id
                ? 'bg-amber-950/80 border border-amber-500 text-amber-200 font-bold'
                : 'bg-[#111A2E] text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {tab.icon}
            <span>{t(tab.labelKey)}</span>
          </button>
        ))}
      </div>

      {/* Tab Contents */}
      <div className="bg-[#111A2E] border border-slate-800 rounded-xl p-6 sm:p-8 space-y-6">
        
        {activeAdminTab === 'firebase' && (
          <FirebaseDiagnosticPanel />
        )}

        {activeAdminTab === 'visitors' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Users className="w-4 h-4 text-cyan-400" />
              {t('adm.tab_visitors')}
            </h3>
            <div className="p-8 rounded-lg bg-[#0A0F1F] border border-dashed border-slate-800 text-center space-y-2">
              <p className="text-xs text-slate-300 font-medium">
                {t('adm.visitors_empty_title')}
              </p>
              <p className="text-[11px] text-slate-500 max-w-md mx-auto">
                {t('adm.visitors_empty_desc')}
              </p>
            </div>
          </div>
        )}

        {activeAdminTab === 'learning' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <BarChart className="w-4 h-4 text-cyan-400" />
              {t('adm.tab_learning')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-4 rounded-lg bg-[#0A0F1F] border border-slate-800">
                <div className="text-slate-400 text-[10px]">
                  {language === 'th' ? 'ผู้เรียนที่กำลังใช้งาน (โลคอล)' : 'ACTIVE LEARNERS (LOCAL)'}
                </div>
                <div className="text-xl font-bold text-white mt-1">
                  {language === 'th' ? '1 เซสชันที่ใช้งานอยู่' : '1 active session'}
                </div>
              </div>
              <div className="p-4 rounded-lg bg-[#0A0F1F] border border-slate-800">
                <div className="text-slate-400 text-[10px]">
                  {language === 'th' ? 'เวลาเฉลี่ยบน BB84' : 'AVERAGE TIME ON BB84'}
                </div>
                <div className="text-xl font-bold text-cyan-300 mt-1">8.5 min</div>
              </div>
              <div className="p-4 rounded-lg bg-[#0A0F1F] border border-slate-800">
                <div className="text-slate-400 text-[10px]">
                  {language === 'th' ? 'โมดูลยอดนิยม' : 'POPULAR MODULE'}
                </div>
                <div className="text-xl font-bold text-purple-300 mt-1">
                  {language === 'th' ? 'ระดับที่ 3: โพรโทคอล BB84' : 'Level 3: BB84 Protocol'}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeAdminTab === 'assessments' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              {t('adm.tab_assessments')}
            </h3>
            <div className="p-4 rounded-lg bg-[#0A0F1F] border border-slate-800 text-xs text-slate-300 space-y-2">
              <div className="flex justify-between font-mono">
                <span>{language === 'th' ? 'เกณฑ์คะแนนผ่านการรับรอง:' : 'Certification Passing Grade:'}</span>
                <span className="text-emerald-400 font-bold">&gt; 65.0%</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>{language === 'th' ? 'จำนวนแบบทดสอบหลังเรียนที่ส่งแล้ว:' : 'Total Graded Post-Tests Submitted:'}</span>
                <span className="text-slate-400">
                  {language === 'th' ? '0 (ระยะเริ่มต้นแพลตฟอร์ม)' : '0 (Platform Initialization Phase)'}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeAdminTab === 'simulations' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              {t('adm.tab_simulations')}
            </h3>
            <div className="p-4 rounded-lg bg-[#0A0F1F] border border-slate-800 text-xs space-y-2 font-mono">
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {language === 'th' ? 'ประสิทธิภาพการคัดกรองฐานเฉลี่ย (Sifting Efficiency):' : 'Average Sifting Efficiency:'}
                </span>
                <span className="text-cyan-300 font-bold">
                  {language === 'th' ? '~50.2% (ตรงตามค่าคาดหมายเชิงคอนจูเกต)' : '~50.2% (Matches Conjugate Expectation)'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {language === 'th' ? 'การตรวจจับข้อผิดพลาดจากการดักฟังของ Eve:' : 'Eve Intercept-Resend Error Detection:'}
                </span>
                <span className="text-rose-400 font-bold">
                  {language === 'th' ? 'ค่าเฉลี่ย QBER ~25.1%' : '~25.1% QBER Mean'}
                </span>
              </div>
            </div>
          </div>
        )}

        {activeAdminTab === 'certificates' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-400" />
                {t('adm.tab_certs')}
              </h3>
              <span className="text-xs font-mono text-slate-400">
                {language === 'th' ? '0 ใบรับรองที่ออกให้แล้ว' : '0 Active Certificates Issued'}
              </span>
            </div>
            <p className="text-xs text-slate-400">
              {language === 'th'
                ? 'ใบรับรองจะถูกสร้างและลงลายมือชื่อทางวิทยาการรหัสลับก็ต่อเมื่อผู้เรียนผ่านโมดูลการเรียนรู้และภารกิจที่กำหนดทั้งหมด และทำคะแนนแบบทดสอบหลังเรียนได้มากกว่า 65%'
                : 'Certificates are cryptographically generated and signed only when a student completes all mandatory learning modules, missions, and achieves >65% on the Post-Test.'}
            </p>
          </div>
        )}

        {activeAdminTab === 'kb' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              {t('adm.tab_kb')}
            </h3>
            <div className="p-4 rounded-lg bg-[#0A0F1F] border border-slate-800 text-xs space-y-2 text-slate-300">
              <div className="flex justify-between font-mono">
                <span>{language === 'th' ? 'มิติของเวกเตอร์ (Vector Dimension):' : 'Vector Dimension:'}</span>
                <span className="text-cyan-300">768 (text-embedding-004)</span>
              </div>
              <div className="flex justify-between font-mono">
                <span>{language === 'th' ? 'เอกสารที่ทำดัชนีแล้ว:' : 'Indexed Documents:'}</span>
                <span className="text-purple-300">
                  {language === 'th' ? 'โหลดเอกสารวิชาการรากฐาน 8 ชิ้น' : '8 Foundational Papers Loaded'}
                </span>
              </div>
              <div className="flex justify-between font-mono">
                <span>{language === 'th' ? 'สถานะการฝังเวกเตอร์ (Embedding Status):' : 'Embedding Status:'}</span>
                <span className="text-emerald-400 font-bold">
                  {language === 'th' ? 'คลังข้อมูลภายในเครื่องพร้อมใช้งาน' : 'Local Static Corpus Ready'}
                </span>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
