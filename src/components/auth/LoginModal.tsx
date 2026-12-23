import React, { useState, useEffect } from 'react';
import { X, User, Mail, Award, LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';

export const LoginModal: React.FC = () => {
  const { user, isLoginModalOpen, closeLoginModal, login } = useAuth();
  const { language } = useLanguage();
  const isTh = language === 'th';

  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isLoginModalOpen) {
      setDisplayName(user?.displayName || '');
      setEmail(user?.email || '');
      setError('');
    }
  }, [isLoginModalOpen, user]);

  if (!isLoginModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = displayName.trim();
    if (clean.length < 2) {
      setError(
        isTh
          ? 'กรุณากรอกชื่อ-นามสกุลอย่างน้อย 2 ตัวอักษร'
          : 'Please enter your full name (at least 2 characters).'
      );
      return;
    }
    login(clean, email);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-2xl bg-[#0D1528] border border-cyan-500/30 shadow-2xl p-6 sm:p-7 space-y-5">
        <button
          onClick={closeLoginModal}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/70 transition-colors"
          aria-label="Close login dialog"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1.5 pr-6">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-950/70 border border-cyan-500/30 text-[11px] font-mono text-cyan-300">
            <Award className="w-3.5 h-3.5" />
            <span>{isTh ? 'บัญชีผู้เรียน Q-KEY' : 'Q-KEY Learner Account'}</span>
          </div>
          <h2 className="text-xl font-bold text-white">
            {isTh ? 'เข้าสู่ระบบผู้เรียน' : 'Sign In as Learner'}
          </h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            {isTh
              ? 'ชื่อ-นามสกุลที่คุณกรอกจะถูกนำไปแสดงบนใบประกาศนียบัตร Q-KEY และหน้าตรวจสอบใบรับรองโดยอัตโนมัติ'
              : 'The name you enter will automatically appear on your Q-KEY certificate and verification page.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300 block">
              {isTh ? 'ชื่อ-นามสกุล (สำหรับใบประกาศนียบัตร) *' : 'Full Name (for Certificate) *'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={displayName}
                onChange={(e) => {
                  setDisplayName(e.target.value);
                  if (error) setError('');
                }}
                placeholder={isTh ? 'เช่น สมชาย ใจดี หรือ Somchai Jaidee' : 'e.g., Alex Quantum'}
                className="w-full bg-[#0A0F1F] border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                autoFocus
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300 block">
              {isTh ? 'อีเมล (ไม่บังคับ)' : 'Email (optional)'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#0A0F1F] border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-rose-400 font-medium">{error}</p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-lg bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-[0_0_16px_rgba(0,229,255,0.25)]"
          >
            <LogIn className="w-4 h-4" />
            <span>
              {user
                ? isTh
                  ? 'บันทึกชื่อผู้เรียน'
                  : 'Update Profile'
                : isTh
                ? 'เข้าสู่ระบบ'
                : 'Sign In'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};
