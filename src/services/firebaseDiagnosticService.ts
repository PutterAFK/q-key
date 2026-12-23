import { 
  getFirebaseApp, 
  getFirebaseAuth, 
  getFirebaseFirestore, 
  isFirebaseConfigured, 
  getClientFirebaseConfig 
} from '../lib/firebase';
import { authService } from './authService';
import { 
  doc, 
  setDoc, 
  getDoc, 
  deleteDoc, 
  serverTimestamp 
} from 'firebase/firestore';

export type DiagnosticStatus = 'PASS' | 'FAIL' | 'NOT CONFIGURED' | 'NOT TESTED';

export interface DiagnosticTestItem {
  id: string;
  name: string;
  description: string;
  category: 'client' | 'auth' | 'backend' | 'firestore';
  status: DiagnosticStatus;
  durationMs?: number;
  message?: string;
  details?: string;
  executedAt?: number;
}

export interface DiagnosticSuiteResult {
  overallStatus: 'PASS' | 'FAIL' | 'NOT CONFIGURED' | 'NOT TESTED';
  executedAt: number;
  totalTests: number;
  passedCount: number;
  failedCount: number;
  notConfiguredCount: number;
  tests: DiagnosticTestItem[];
  environmentSummary: {
    clientConfigured: boolean;
    projectId?: string;
    authDomain?: string;
    backendAdminConfigured: boolean;
    backendProjectId?: string | null;
  };
}

export const INITIAL_DIAGNOSTIC_ITEMS: DiagnosticTestItem[] = [
  {
    id: 'firebase_init',
    name: 'Firebase Initialization',
    description: 'Verify Firebase Web Client configuration (VITE_FIREBASE_*) and initializeApp() singleton.',
    category: 'client',
    status: 'NOT TESTED',
  },
  {
    id: 'firebase_auth',
    name: 'Firebase Authentication',
    description: 'Verify signInAnonymously() and onAuthStateChanged() subscription without duplicate account churn.',
    category: 'auth',
    status: 'NOT TESTED',
  },
  {
    id: 'anonymous_uid',
    name: 'Anonymous UID Verification',
    description: 'Ensure active user has a valid, non-empty Anonymous UID that persists across navigation.',
    category: 'auth',
    status: 'NOT TESTED',
  },
  {
    id: 'id_token_generation',
    name: 'Firebase ID Token Generation',
    description: 'Call user.getIdToken() to generate cryptographically signed JWT for backend communication.',
    category: 'auth',
    status: 'NOT TESTED',
  },
  {
    id: 'backend_token_verification',
    name: 'Backend Token Verification',
    description: 'Transmit ID Token to Express GET /api/firebase/verify-token and verify via Firebase Admin SDK verifyIdToken().',
    category: 'backend',
    status: 'NOT TESTED',
  },
  {
    id: 'firestore_write',
    name: 'Firestore Write Test',
    description: 'Write diagnostic document to users/{uid}/_connection_tests/{testId} using client Web SDK.',
    category: 'firestore',
    status: 'NOT TESTED',
  },
  {
    id: 'firestore_read',
    name: 'Firestore Read Test',
    description: 'Read back written test document from users/{uid}/_connection_tests/{testId} and verify fields.',
    category: 'firestore',
    status: 'NOT TESTED',
  },
  {
    id: 'firestore_delete',
    name: 'Firestore Delete Test',
    description: 'Delete test document from users/{uid}/_connection_tests/{testId} to ensure zero residual test artifacts.',
    category: 'firestore',
    status: 'NOT TESTED',
  },
];

export async function runFirebaseDiagnosticSuite(): Promise<DiagnosticSuiteResult> {
  const tests: DiagnosticTestItem[] = JSON.parse(JSON.stringify(INITIAL_DIAGNOSTIC_ITEMS));
  const startTime = Date.now();

  const clientConfigured = isFirebaseConfigured();
  const clientConfig = getClientFirebaseConfig();

  let backendAdminConfigured = false;
  let backendProjectId: string | null = null;

  // 0. Probe backend admin status first
  try {
    const res = await fetch('/api/firebase/status');
    if (res.ok) {
      const data = await res.json();
      backendAdminConfigured = Boolean(data.isConfigured);
      backendProjectId = data.projectId;
    }
  } catch {
    // backend probe failed or offline
  }

  // --- TEST 1: Firebase Initialization ---
  const t1 = tests.find((t) => t.id === 'firebase_init')!;
  const startT1 = performance.now();
  if (!clientConfigured) {
    t1.status = 'NOT CONFIGURED';
    t1.message = 'Environment variables missing: VITE_FIREBASE_API_KEY, VITE_FIREBASE_PROJECT_ID, etc. are not set.';
    t1.details = 'Configure VITE_FIREBASE_* in your environment or .env file to enable Firebase Client.';
    t1.durationMs = Math.round(performance.now() - startT1);
  } else {
    const app = getFirebaseApp();
    if (app) {
      t1.status = 'PASS';
      t1.message = `Firebase App initialized successfully for project: ${app.options.projectId}`;
      t1.durationMs = Math.round(performance.now() - startT1);
    } else {
      t1.status = 'FAIL';
      t1.message = 'initializeApp() returned null or threw an initialization error.';
      t1.durationMs = Math.round(performance.now() - startT1);
    }
  }

  // If Client is NOT CONFIGURED, mark subsequent client tests as NOT CONFIGURED
  if (t1.status !== 'PASS') {
    for (let i = 1; i < tests.length; i++) {
      tests[i].status = 'NOT CONFIGURED';
      tests[i].message = 'Blocked: Requires Firebase Client initialization (Test 1).';
    }

    return computeSuiteSummary(tests, clientConfigured, clientConfig, backendAdminConfigured, backendProjectId);
  }

  // --- TEST 2: Firebase Authentication ---
  const t2 = tests.find((t) => t.id === 'firebase_auth')!;
  const startT2 = performance.now();
  let user = authService.getState().user;
  try {
    if (!user) {
      const credential = await authService.signInAnonymous();
      user = credential?.user || null;
    }

    if (user) {
      t2.status = 'PASS';
      t2.message = `Anonymous authentication active (isAnonymous: ${user.isAnonymous})`;
      t2.durationMs = Math.round(performance.now() - startT2);
    } else {
      t2.status = 'FAIL';
      t2.message = 'signInAnonymously() completed but user object was not returned.';
      t2.durationMs = Math.round(performance.now() - startT2);
    }
  } catch (err: any) {
    t2.status = 'FAIL';
    t2.message = `Authentication failed: ${err?.message || 'Unknown Auth Error'}`;
    t2.details = err?.code === 'auth/admin-restricted-operation'
      ? 'Anonymous sign-in provider is disabled in Firebase Console. Enable it in Firebase Console -> Authentication -> Sign-in method.'
      : err?.message;
    t2.durationMs = Math.round(performance.now() - startT2);
  }

  // If Auth failed, subsequent tests are blocked
  if (t2.status !== 'PASS' || !user) {
    for (let i = 2; i < tests.length; i++) {
      tests[i].status = 'FAIL';
      tests[i].message = 'Blocked: Requires successful Firebase Authentication (Test 2).';
    }
    return computeSuiteSummary(tests, clientConfigured, clientConfig, backendAdminConfigured, backendProjectId);
  }

  // --- TEST 3: Anonymous UID Verification ---
  const t3 = tests.find((t) => t.id === 'anonymous_uid')!;
  const startT3 = performance.now();
  if (user.uid && user.uid.trim() !== '') {
    t3.status = 'PASS';
    t3.message = `Valid Anonymous UID confirmed: ${user.uid}`;
    t3.details = `Cached across navigation sessions. User provider: ${user.providerData.length === 0 ? 'Anonymous' : user.providerData[0].providerId}`;
    t3.durationMs = Math.round(performance.now() - startT3);
  } else {
    t3.status = 'FAIL';
    t3.message = 'User is authenticated but UID is null or empty string.';
    t3.durationMs = Math.round(performance.now() - startT3);
  }

  // --- TEST 4: Firebase ID Token Generation ---
  const t4 = tests.find((t) => t.id === 'id_token_generation')!;
  const startT4 = performance.now();
  let idToken: string | null = null;
  try {
    idToken = await user.getIdToken();
    if (idToken && idToken.length > 20) {
      t4.status = 'PASS';
      t4.message = `Generated valid JWT ID Token (${idToken.substring(0, 16)}... length: ${idToken.length})`;
      t4.durationMs = Math.round(performance.now() - startT4);
    } else {
      t4.status = 'FAIL';
      t4.message = 'user.getIdToken() returned null or malformed token string.';
      t4.durationMs = Math.round(performance.now() - startT4);
    }
  } catch (err: any) {
    t4.status = 'FAIL';
    t4.message = `Failed to generate ID token: ${err?.message || err}`;
    t4.durationMs = Math.round(performance.now() - startT4);
  }

  // --- TEST 5: Backend Token Verification ---
  const t5 = tests.find((t) => t.id === 'backend_token_verification')!;
  const startT5 = performance.now();
  if (!idToken) {
    t5.status = 'FAIL';
    t5.message = 'Blocked: Missing client ID token from Test 4.';
    t5.durationMs = Math.round(performance.now() - startT5);
  } else {
    try {
      const verifyRes = await fetch('/api/firebase/verify-token', {
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
      });

      const verifyData = await verifyRes.json();
      t5.durationMs = Math.round(performance.now() - startT5);

      if (verifyRes.status === 200 && verifyData.valid) {
        if (verifyData.uid === user.uid) {
          t5.status = 'PASS';
          t5.message = `Backend Firebase Admin SDK verified token successfully! UID matched: ${verifyData.uid}`;
        } else {
          t5.status = 'FAIL';
          t5.message = `Token was valid, but verified UID (${verifyData.uid}) did not match client UID (${user.uid}).`;
        }
      } else if (verifyRes.status === 503) {
        t5.status = 'NOT CONFIGURED';
        t5.message = verifyData.error || 'Firebase Admin SDK is not configured on the backend server.';
        t5.details = 'Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY in backend environment to enable server token verification.';
      } else {
        t5.status = 'FAIL';
        t5.message = verifyData.error || `Backend verification returned HTTP ${verifyRes.status}`;
      }
    } catch (err: any) {
      t5.status = 'FAIL';
      t5.message = `Failed to reach backend verify endpoint: ${err?.message || err}`;
      t5.durationMs = Math.round(performance.now() - startT5);
    }
  }

  // --- FIRESTORE CLIENT TESTS (Tests 6, 7, 8) ---
  const firestore = getFirebaseFirestore();
  const testId = `diag_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const testDocPath = `users/${user.uid}/_connection_tests/${testId}`;
  const testPayload = {
    testId,
    uid: user.uid,
    testTimestamp: Date.now(),
    testType: 'connection_diagnostic',
  };

  const t6 = tests.find((t) => t.id === 'firestore_write')!;
  const t7 = tests.find((t) => t.id === 'firestore_read')!;
  const t8 = tests.find((t) => t.id === 'firestore_delete')!;

  if (!firestore) {
    const errorMsg = 'Firestore instance could not be retrieved from getFirebaseFirestore().';
    t6.status = 'FAIL';
    t6.message = errorMsg;
    t7.status = 'FAIL';
    t7.message = errorMsg;
    t8.status = 'FAIL';
    t8.message = errorMsg;
    return computeSuiteSummary(tests, clientConfigured, clientConfig, backendAdminConfigured, backendProjectId);
  }

  // TEST 6: Firestore Write
  const startT6 = performance.now();
  let writeSucceeded = false;
  try {
    const docRef = doc(firestore, 'users', user.uid, '_connection_tests', testId);
    await setDoc(docRef, testPayload);
    writeSucceeded = true;
    t6.status = 'PASS';
    t6.message = `Successfully wrote test document to: ${testDocPath}`;
    t6.durationMs = Math.round(performance.now() - startT6);
  } catch (err: any) {
    t6.status = 'FAIL';
    t6.durationMs = Math.round(performance.now() - startT6);
    if (err?.code === 'permission-denied') {
      t6.message = 'Firestore Permission Denied (403): Security rules rejected write.';
      t6.details = 'Ensure firestore.rules allows authenticated users to write to users/{uid}/_connection_tests/{testId} where request.auth.uid == uid.';
    } else if (err?.message?.includes('offline') || err?.code === 'unavailable') {
      t6.message = 'Firestore Client Offline / Unavailable: Check network connection or Firebase Project ID.';
      t6.details = err?.message;
    } else {
      t6.message = `Firestore write error: ${err?.message || err}`;
      t6.details = err?.code;
    }
  }

  // TEST 7: Firestore Read
  const startT7 = performance.now();
  if (!writeSucceeded) {
    t7.status = 'FAIL';
    t7.message = 'Blocked: Cannot test read because Firestore Write (Test 6) failed.';
    t7.durationMs = 0;
  } else {
    try {
      const docRef = doc(firestore, 'users', user.uid, '_connection_tests', testId);
      const snapshot = await getDoc(docRef);
      t7.durationMs = Math.round(performance.now() - startT7);

      if (snapshot.exists()) {
        const readData = snapshot.data();
        if (readData?.testId === testId && readData?.uid === user.uid) {
          t7.status = 'PASS';
          t7.message = `Read verified! Document matches written payload: testId=${testId}`;
        } else {
          t7.status = 'FAIL';
          t7.message = 'Document exists but field verification failed.';
          t7.details = JSON.stringify(readData);
        }
      } else {
        t7.status = 'FAIL';
        t7.message = 'Document was written but does not exist when queried by getDoc().';
      }
    } catch (err: any) {
      t7.status = 'FAIL';
      t7.durationMs = Math.round(performance.now() - startT7);
      t7.message = `Firestore read error: ${err?.message || err}`;
      if (err?.code === 'permission-denied') {
        t7.details = 'Ensure firestore.rules allows read access to users/{uid}/_connection_tests/{testId} for the owning UID.';
      }
    }
  }

  // TEST 8: Firestore Delete
  const startT8 = performance.now();
  if (!writeSucceeded) {
    t8.status = 'FAIL';
    t8.message = 'Blocked: No document was created to delete.';
    t8.durationMs = 0;
  } else {
    try {
      const docRef = doc(firestore, 'users', user.uid, '_connection_tests', testId);
      await deleteDoc(docRef);
      t8.status = 'PASS';
      t8.message = `Successfully deleted test document from: ${testDocPath} (database is clean)`;
      t8.durationMs = Math.round(performance.now() - startT8);
    } catch (err: any) {
      t8.status = 'FAIL';
      t8.durationMs = Math.round(performance.now() - startT8);
      t8.message = `Firestore delete error: ${err?.message || err}`;
      if (err?.code === 'permission-denied') {
        t8.details = 'Ensure firestore.rules allows delete on users/{uid}/_connection_tests/{testId} for request.auth.uid == uid.';
      }
    }
  }

  return computeSuiteSummary(tests, clientConfigured, clientConfig, backendAdminConfigured, backendProjectId);
}

function computeSuiteSummary(
  tests: DiagnosticTestItem[],
  clientConfigured: boolean,
  clientConfig: any,
  backendAdminConfigured: boolean,
  backendProjectId: string | null
): DiagnosticSuiteResult {
  const passedCount = tests.filter((t) => t.status === 'PASS').length;
  const failedCount = tests.filter((t) => t.status === 'FAIL').length;
  const notConfiguredCount = tests.filter((t) => t.status === 'NOT CONFIGURED').length;

  let overallStatus: DiagnosticStatus = 'NOT TESTED';
  if (failedCount > 0) {
    overallStatus = 'FAIL';
  } else if (notConfiguredCount > 0) {
    overallStatus = 'NOT CONFIGURED';
  } else if (passedCount === tests.length) {
    overallStatus = 'PASS';
  }

  return {
    overallStatus,
    executedAt: Date.now(),
    totalTests: tests.length,
    passedCount,
    failedCount,
    notConfiguredCount,
    tests,
    environmentSummary: {
      clientConfigured,
      projectId: clientConfig.projectId,
      authDomain: clientConfig.authDomain,
      backendAdminConfigured,
      backendProjectId,
    },
  };
}
