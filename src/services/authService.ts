import { 
  signInAnonymously, 
  onAuthStateChanged, 
  User, 
  UserCredential,
  signOut 
} from 'firebase/auth';
import { getFirebaseAuth, isFirebaseConfigured } from '../lib/firebase';

const CACHED_ANON_UID_KEY = 'qkey_anon_uid_cache_v1';

export interface AuthState {
  isConfigured: boolean;
  isLoading: boolean;
  isAuthenticated: boolean;
  isAnonymous: boolean;
  user: User | null;
  uid: string | null;
  idToken: string | null;
  error: string | null;
}

type AuthSubscriber = (state: AuthState) => void;

class AuthService {
  private state: AuthState = {
    isConfigured: isFirebaseConfigured(),
    isLoading: isFirebaseConfigured(),
    isAuthenticated: false,
    isAnonymous: false,
    user: null,
    uid: null,
    idToken: null,
    error: null,
  };

  private subscribers: Set<AuthSubscriber> = new Set();
  private isSigningIn = false;
  private initialized = false;

  constructor() {
    // Check for previously cached UID to maintain stability across quick renders
    try {
      const cachedUid = localStorage.getItem(CACHED_ANON_UID_KEY);
      if (cachedUid) {
        this.state.uid = cachedUid;
      }
    } catch {
      // ignore storage access issues
    }
  }

  public init(): void {
    if (this.initialized) return;
    this.initialized = true;

    if (!isFirebaseConfigured()) {
      this.updateState({
        isConfigured: false,
        isLoading: false,
        error: 'Firebase Web Client is not configured. Environment variables (VITE_FIREBASE_*) are missing.',
      });
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) {
      this.updateState({
        isConfigured: false,
        isLoading: false,
        error: 'Firebase Auth instance could not be initialized.',
      });
      return;
    }

    // Set up auth state listener
    onAuthStateChanged(
      auth,
      async (user) => {
        if (user) {
          try {
            const token = await user.getIdToken();
            try {
              localStorage.setItem(CACHED_ANON_UID_KEY, user.uid);
            } catch {
              // ignore
            }

            this.updateState({
              isLoading: false,
              isAuthenticated: true,
              isAnonymous: user.isAnonymous,
              user,
              uid: user.uid,
              idToken: token,
              error: null,
            });
          } catch (err: any) {
            console.error('[AuthService] Error obtaining ID token:', err);
            this.updateState({
              isLoading: false,
              isAuthenticated: true,
              isAnonymous: user.isAnonymous,
              user,
              uid: user.uid,
              error: err?.message || 'Failed to fetch ID token',
            });
          }
        } else {
          // If no user exists and we are not in the middle of signing in, perform anonymous sign in
          if (!this.isSigningIn) {
            this.signInAnonymous();
          } else {
            this.updateState({
              isLoading: false,
              isAuthenticated: false,
              isAnonymous: false,
              user: null,
              idToken: null,
            });
          }
        }
      },
      (error) => {
        console.error('[AuthService] onAuthStateChanged error:', error);
        this.updateState({
          isLoading: false,
          error: error.message || 'Firebase Auth state listener error',
        });
      }
    );
  }

  public async signInAnonymous(): Promise<UserCredential | null> {
    if (!isFirebaseConfigured()) {
      const errorMsg = 'Cannot sign in anonymously: Firebase is not configured (missing VITE_FIREBASE_*).';
      this.updateState({ isLoading: false, error: errorMsg });
      throw new Error(errorMsg);
    }

    const auth = getFirebaseAuth();
    if (!auth) {
      const errorMsg = 'Firebase Auth is not available.';
      this.updateState({ isLoading: false, error: errorMsg });
      throw new Error(errorMsg);
    }

    // If already authenticated anonymously with an active user, don't create a new one
    if (auth.currentUser && auth.currentUser.isAnonymous) {
      const token = await auth.currentUser.getIdToken();
      this.updateState({
        isLoading: false,
        isAuthenticated: true,
        isAnonymous: true,
        user: auth.currentUser,
        uid: auth.currentUser.uid,
        idToken: token,
        error: null,
      });
      return { user: auth.currentUser } as UserCredential;
    }

    if (this.isSigningIn) {
      return null;
    }

    this.isSigningIn = true;
    this.updateState({ isLoading: true, error: null });

    try {
      const credential = await signInAnonymously(auth);
      const user = credential.user;
      const token = await user.getIdToken();

      try {
        localStorage.setItem(CACHED_ANON_UID_KEY, user.uid);
      } catch {
        // ignore
      }

      this.updateState({
        isLoading: false,
        isAuthenticated: true,
        isAnonymous: user.isAnonymous,
        user,
        uid: user.uid,
        idToken: token,
        error: null,
      });

      return credential;
    } catch (error: any) {
      console.error('[AuthService] signInAnonymously error:', error);
      this.updateState({
        isLoading: false,
        error: error?.message || 'Anonymous authentication failed',
      });
      throw error;
    } finally {
      this.isSigningIn = false;
    }
  }

  public async getIdToken(forceRefresh = false): Promise<string | null> {
    const auth = getFirebaseAuth();
    if (!auth || !auth.currentUser) return null;

    try {
      const token = await auth.currentUser.getIdToken(forceRefresh);
      this.state.idToken = token;
      return token;
    } catch (err) {
      console.error('[AuthService] getIdToken error:', err);
      return null;
    }
  }

  public getState(): AuthState {
    return { ...this.state };
  }

  public subscribe(subscriber: AuthSubscriber): () => void {
    this.subscribers.add(subscriber);
    subscriber(this.getState());
    return () => {
      this.subscribers.delete(subscriber);
    };
  }

  private updateState(partial: Partial<AuthState>): void {
    this.state = { ...this.state, ...partial };
    this.subscribers.forEach((sub) => {
      try {
        sub(this.getState());
      } catch (err) {
        console.error('[AuthService] Subscriber error:', err);
      }
    });
  }
}

export const authService = new AuthService();
