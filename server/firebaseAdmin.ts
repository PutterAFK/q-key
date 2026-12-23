import { initializeApp, cert, getApps, App } from 'firebase-admin/app';
import { getAuth, DecodedIdToken } from 'firebase-admin/auth';

let isInitialized = false;
let initError: string | null = null;
let adminApp: App | null = null;

export interface FirebaseAdminStatus {
  isConfigured: boolean;
  projectId: string | null;
  clientEmail: string | null;
  error: string | null;
}

export function initFirebaseAdmin(): boolean {
  if (isInitialized) {
    return true;
  }

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    // Check if running in GCP environment with default credentials
    if (process.env.GOOGLE_APPLICATION_CREDENTIALS) {
      try {
        adminApp = initializeApp();
        isInitialized = true;
        initError = null;
        console.log('[Firebase Admin] Initialized with GOOGLE_APPLICATION_CREDENTIALS');
        return true;
      } catch (err: any) {
        initError = err?.message || 'Failed to initialize with GOOGLE_APPLICATION_CREDENTIALS';
      }
    }

    initError = 'Missing required environment variables: FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, or FIREBASE_PRIVATE_KEY';
    return false;
  }

  // Handle potential escaped newlines in private key string
  if (privateKey.includes('\\n')) {
    privateKey = privateKey.replace(/\\n/g, '\n');
  }

  try {
    const existingApps = getApps();
    if (existingApps.length === 0) {
      adminApp = initializeApp({
        credential: cert({
          projectId,
          clientEmail,
          privateKey,
        }),
      });
    } else {
      adminApp = existingApps[0];
    }
    isInitialized = true;
    initError = null;
    console.log('[Firebase Admin] Successfully initialized with service account credentials for project:', projectId);
    return true;
  } catch (error: any) {
    initError = error?.message || 'Failed to initialize Firebase Admin SDK';
    console.error('[Firebase Admin] Initialization error:', initError);
    return false;
  }
}

export function getFirebaseAdminStatus(): FirebaseAdminStatus {
  const isConfigured = initFirebaseAdmin();
  return {
    isConfigured,
    projectId: process.env.FIREBASE_PROJECT_ID || null,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL ? `${process.env.FIREBASE_CLIENT_EMAIL.substring(0, 5)}...` : null,
    error: isConfigured ? null : initError,
  };
}

export async function verifyFirebaseBearerToken(authHeader: string | undefined): Promise<{
  valid: boolean;
  uid?: string;
  decodedToken?: DecodedIdToken;
  error?: string;
  statusCode: number;
}> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      valid: false,
      statusCode: 401,
      error: 'Missing or malformed Authorization header. Expected format: "Bearer <token>"',
    };
  }

  const idToken = authHeader.split('Bearer ')[1]?.trim();
  if (!idToken) {
    return {
      valid: false,
      statusCode: 401,
      error: 'Empty bearer token provided',
    };
  }

  if (!initFirebaseAdmin()) {
    return {
      valid: false,
      statusCode: 503,
      error: `Firebase Admin SDK is not configured on this server: ${initError || 'Missing service account environment variables'}.`,
    };
  }

  try {
    const auth = adminApp ? getAuth(adminApp) : getAuth();
    const decodedToken = await auth.verifyIdToken(idToken);
    return {
      valid: true,
      statusCode: 200,
      uid: decodedToken.uid,
      decodedToken,
    };
  } catch (err: any) {
    console.error('[Firebase Admin] verifyIdToken error:', err?.message || err);
    return {
      valid: false,
      statusCode: 401,
      error: `Token verification failed: ${err?.message || 'Invalid or expired Firebase ID token'}`,
    };
  }
}

