import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Play, 
  RefreshCw, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Clock, 
  ShieldCheck, 
  Key, 
  Server, 
  Database, 
  Copy, 
  Check, 
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Info
} from 'lucide-react';
import { 
  runFirebaseDiagnosticSuite, 
  INITIAL_DIAGNOSTIC_ITEMS, 
  DiagnosticSuiteResult, 
  DiagnosticStatus, 
  DiagnosticTestItem 
} from '../../services/firebaseDiagnosticService';
import { authService, AuthState } from '../../services/authService';
import { isFirebaseConfigured, getClientFirebaseConfig } from '../../lib/firebase';
import { useLanguage } from '../../context/LanguageContext';

export const FirebaseDiagnosticPanel: React.FC = () => {
  const { language } = useLanguage();
  const isThai = language === 'th';

  const [tests, setTests] = useState<DiagnosticTestItem[]>(INITIAL_DIAGNOSTIC_ITEMS);
  const [suiteResult, setSuiteResult] = useState<DiagnosticSuiteResult | null>(null);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [authState, setAuthState] = useState<AuthState>(authService.getState());
  const [copiedReport, setCopiedReport] = useState<boolean>(false);
  const [showRulesGuide, setShowRulesGuide] = useState<boolean>(false);
  const [backendStatus, setBackendStatus] = useState<{ isConfigured: boolean; projectId: string | null; error: string | null } | null>(null);

  // Subscribe to auth service state
  useEffect(() => {
    authService.init();
    const unsub = authService.subscribe((state) => {
      setAuthState(state);
    });

    // Probe backend admin status
    fetch('/api/firebase/status')
      .then((res) => res.json())
      .then((data) => setBackendStatus(data))
      .catch(() => setBackendStatus({ isConfigured: false, projectId: null, error: 'Could not contact backend API' }));

    return () => unsub();
  }, []);

  const handleRunAllTests = async () => {
    setIsRunning(true);
    try {
      const result = await runFirebaseDiagnosticSuite();
      setSuiteResult(result);
      setTests(result.tests);
    } catch (err: any) {
      console.error('[FirebaseDiagnostic] Unexpected error running suite:', err);
    } finally {
      setIsRunning(false);
    }
  };

  const handleCopyReport = () => {
    const reportText = `[Q-KEY Firebase Phase 1 Diagnostic Report]
Timestamp: ${new Date().toISOString()}
Client Configured: ${isFirebaseConfigured() ? 'YES' : 'NO'}
Client Project ID: ${getClientFirebaseConfig().projectId || 'N/A'}
Backend Admin Configured: ${backendStatus?.isConfigured ? 'YES' : 'NO'}
Anonymous UID: ${authState.uid || 'None'}
Overall Result: ${suiteResult?.overallStatus || 'NOT TESTED'}

Tests Breakdown:
${tests.map((t, idx) => `${idx + 1}. [${t.status}] ${t.name} (${t.durationMs ? t.durationMs + 'ms' : 'N/A'}): ${t.message || t.description}`).join('\n')}
`;
    navigator.clipboard.writeText(reportText);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 2000);
  };

  const renderStatusBadge = (status: DiagnosticStatus) => {
    switch (status) {
      case 'PASS':
        return (
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
            PASS
          </span>
        );
      case 'FAIL':
        return (
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-rose-950/80 text-rose-300 border border-rose-500/40 flex items-center gap-1">
            <XCircle className="w-3.5 h-3.5 text-rose-400" />
            FAIL
          </span>
        );
      case 'NOT CONFIGURED':
        return (
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-amber-950/80 text-amber-300 border border-amber-500/40 flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
            NOT CONFIGURED
          </span>
        );
      case 'NOT TESTED':
      default:
        return (
          <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            NOT TESTED
          </span>
        );
    }
  };

  const clientConfig = getClientFirebaseConfig();

  return (
    <div className="space-y-6">
      
      {/* Title & Diagnostic Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
        <div>
          <div className="text-xs font-mono text-amber-400 mb-1 flex items-center gap-1.5 font-semibold">
            <Flame className="w-4 h-4 text-amber-500" />
            <span>PHASE 1 INTEGRATION SUITE</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
            <span>{isThai ? 'ชุดทดสอบการเชื่อมต่อ Firebase & Firestore' : 'Firebase & Firestore Diagnostic Suite'}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            {isThai 
              ? 'ระบบทดสอบจริง 8 ขั้นตอนเพื่อตรวจสอบความถูกต้องของ Web SDK, Anonymous Auth, Backend ID Token Verification และ Firestore Security Rules'
              : 'End-to-end 8-stage verification testing client Web SDK, Anonymous Auth, Backend Token Verification, and Firestore Security Rules.'}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleCopyReport}
            className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono flex items-center gap-1.5 transition-colors border border-slate-700"
            title="Copy Diagnostic Output"
          >
            {copiedReport ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedReport ? (isThai ? 'คัดลอกแล้ว' : 'Copied') : (isThai ? 'คัดลอกผล' : 'Copy Report')}</span>
          </button>

          <button
            onClick={handleRunAllTests}
            disabled={isRunning}
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs font-mono flex items-center gap-2 transition-all shadow-[0_0_15px_rgba(245,158,11,0.25)] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isRunning ? (
              <>
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>{isThai ? 'กำลังรันทดสอบ...' : 'Running Suite...'}</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isThai ? 'รันทดสอบทั้งหมด (Run All)' : 'Run All Tests'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Environment Readiness Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs font-mono">
        {/* Card 1: Web Client */}
        <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span className="flex items-center gap-1">
              <Key className="w-3 h-3 text-cyan-400" />
              Client SDK (Web)
            </span>
            <span className={isFirebaseConfigured() ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
              {isFirebaseConfigured() ? 'CONFIGURED' : 'NOT CONFIGURED'}
            </span>
          </div>
          <div className="text-white text-xs truncate">
            {clientConfig.projectId || (isThai ? 'ยังไม่ได้ระบุ Project ID' : 'No Project ID Set')}
          </div>
          <div className="text-[10px] text-slate-500">
            {clientConfig.apiKey ? (isThai ? 'ระบุ API Key แล้ว' : 'API Key: Present') : (isThai ? 'ขาด VITE_FIREBASE_API_KEY' : 'Missing VITE_FIREBASE_API_KEY')}
          </div>
        </div>

        {/* Card 2: Anonymous Auth */}
        <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-purple-400" />
              Anonymous Auth
            </span>
            <span className={authState.isAuthenticated ? 'text-emerald-400 font-bold' : 'text-slate-400 font-bold'}>
              {authState.isAuthenticated ? 'AUTHENTICATED' : 'WAITING'}
            </span>
          </div>
          <div className="text-white text-xs truncate font-mono">
            {authState.uid ? `UID: ${authState.uid.substring(0, 14)}...` : (isThai ? 'ยังไม่มี UID ในเซสชัน' : 'No active session UID')}
          </div>
          <div className="text-[10px] text-slate-500">
            {authState.isAnonymous ? 'Provider: Anonymous' : 'Provider: None / Disconnected'}
          </div>
        </div>

        {/* Card 3: Backend Admin SDK */}
        <div className="p-4 rounded-xl bg-[#0A0F1F] border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-[10px] uppercase">
            <span className="flex items-center gap-1">
              <Server className="w-3 h-3 text-emerald-400" />
              Backend Admin SDK
            </span>
            <span className={backendStatus?.isConfigured ? 'text-emerald-400 font-bold' : 'text-amber-400 font-bold'}>
              {backendStatus?.isConfigured ? 'CONFIGURED' : 'NOT CONFIGURED'}
            </span>
          </div>
          <div className="text-white text-xs truncate">
            {backendStatus?.projectId || (isThai ? 'ขาด Service Account Key' : 'Missing Service Account Key')}
          </div>
          <div className="text-[10px] text-slate-500">
            {backendStatus?.isConfigured ? 'Ready for verifyIdToken()' : 'FIREBASE_PRIVATE_KEY needed'}
          </div>
        </div>
      </div>

      {/* 8-Stage Diagnostic Test Matrix */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
          <span>{isThai ? 'รายการตรวจสอบการเชื่อมต่อ (8 รายการ)' : 'Connection Verification Matrix (8 Stages)'}</span>
          {suiteResult && (
            <span className="text-[11px]">
              Passed: <strong className="text-emerald-400">{suiteResult.passedCount}</strong> / {suiteResult.totalTests}
            </span>
          )}
        </div>

        <div className="space-y-2.5">
          {tests.map((item, idx) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl bg-[#0A0F1F] border border-slate-800 hover:border-slate-700 transition-colors space-y-2"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-6 h-6 rounded-md bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-xs font-bold text-slate-400 shrink-0 mt-0.5">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-2">
                      <span>{item.name}</span>
                      {item.durationMs !== undefined && (
                        <span className="text-[10px] font-mono text-slate-500 font-normal">
                          ({item.durationMs}ms)
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug mt-0.5">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 self-start sm:self-auto">
                  {renderStatusBadge(item.status)}
                </div>
              </div>

              {/* Result Message or Actionable Instructions */}
              {item.message && (
                <div className={`p-2.5 rounded-lg text-xs font-mono leading-relaxed ${
                  item.status === 'PASS' 
                    ? 'bg-emerald-950/40 text-emerald-200 border border-emerald-500/20'
                    : item.status === 'NOT CONFIGURED'
                    ? 'bg-amber-950/40 text-amber-200 border border-amber-500/20'
                    : item.status === 'FAIL'
                    ? 'bg-rose-950/40 text-rose-200 border border-rose-500/20'
                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                }`}>
                  <div>{item.message}</div>
                  {item.details && (
                    <div className="mt-1 text-[11px] opacity-80 pt-1 border-t border-current/20">
                      <strong>Remedy:</strong> {item.details}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Accordion: Firestore Security Rules & Configuration Guide */}
      <div className="rounded-xl bg-[#0A0F1F] border border-slate-800 overflow-hidden">
        <button
          onClick={() => setShowRulesGuide(!showRulesGuide)}
          className="w-full px-4 py-3 flex items-center justify-between text-xs font-mono text-slate-300 hover:text-white transition-colors"
        >
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-cyan-400" />
            <span>{isThai ? 'คำแนะนำการตั้งค่า Security Rules & Environment Variables' : 'Security Rules & Setup Reference Guide'}</span>
          </div>
          {showRulesGuide ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showRulesGuide && (
          <div className="p-4 border-t border-slate-800 text-xs space-y-4 font-mono">
            <div>
              <div className="text-cyan-300 font-bold mb-1">1. Firestore Security Rules (firestore.rules)</div>
              <p className="text-[11px] text-slate-400 mb-2">
                {isThai 
                  ? 'ระบบใช้ Security Rules แบบปิดทุกสิทธิ์โดยค่าเริ่มต้น และอนุญาตเฉพาะเอกสารทดสอบที่มี UID ตรงกับผู้ใช้:'
                  : 'Rules enforce strict default-deny with scoped access to the authenticated user UID:'}
              </p>
              <pre className="p-3 rounded bg-[#070B14] text-[11px] text-slate-300 overflow-x-auto border border-slate-800">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} { allow read, write: if false; }
    match /users/{uid}/_connection_tests/{testId} {
      allow read, delete: if request.auth != null && request.auth.uid == uid;
      allow create, update: if request.auth != null && request.auth.uid == uid
        && request.resource.data.keys().hasOnly(['testId', 'uid', 'testTimestamp', 'testType'])
        && request.resource.data.uid == request.auth.uid;
    }
  }
}`}
              </pre>
            </div>

            <div>
              <div className="text-amber-300 font-bold mb-1">2. Environment Variables (.env / Secrets)</div>
              <p className="text-[11px] text-slate-400 mb-2">
                {isThai
                  ? 'กำหนดค่าตัวแปรต่อไปนี้ในสภาพแวดล้อมเพื่อทดสอบเชื่อมต่อกับ Firebase Project จริง:'
                  : 'Set the following variables in your environment to run tests against a live Firebase Project:'}
              </p>
              <pre className="p-3 rounded bg-[#070B14] text-[11px] text-slate-300 overflow-x-auto border border-slate-800">
{`# Client Web SDK (prefixed with VITE_)
VITE_FIREBASE_API_KEY="AIzaSy..."
VITE_FIREBASE_AUTH_DOMAIN="your-app.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="your-project-id"
VITE_FIREBASE_STORAGE_BUCKET="your-app.firebasestorage.app"
VITE_FIREBASE_MESSAGING_SENDER_ID="123456789"
VITE_FIREBASE_APP_ID="1:123456789:web:abcdef"

# Server Admin SDK (Server environment only, never sent to browser)
FIREBASE_PROJECT_ID="your-project-id"
FIREBASE_CLIENT_EMAIL="firebase-adminsdk@your-project-id.iam.gserviceaccount.com"
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----\\n"`}
              </pre>
            </div>
          </div>
        )}
      </div>

    </div>
  );
};
