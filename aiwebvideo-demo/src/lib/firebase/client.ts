export const isFirebaseConfigured = false;

type DemoUser = {
  uid: string;
  email: string;
  getIdToken: () => Promise<string>;
};

const demoUser: DemoUser = {
  uid: 'demo-admin',
  email: 'demo@aiwebvideo.com',
  getIdToken: async () => 'aiwebvideo-demo-token',
};

function ensureDemoSession() {
  if (typeof window !== 'undefined' && !localStorage.getItem('aiwebvideo_token')) {
    localStorage.setItem('aiwebvideo_token', 'aiwebvideo-demo-token');
  }
}

export async function signInWithGoogle() {
  ensureDemoSession();
  window.dispatchEvent(new Event('aiwebvideo-auth-changed'));
  return { user: demoUser };
}

export const signInWithGithub = signInWithGoogle;
export const signInWithFacebook = signInWithGoogle;
export const signUpWithEmail = async () => signInWithGoogle();
export const signInWithEmail = async () => signInWithGoogle();

export async function signOut() {
  localStorage.removeItem('aiwebvideo_token');
  window.dispatchEvent(new Event('aiwebvideo-auth-changed'));
}

export function watchAuthState(callback: (user: DemoUser | null) => void) {
  ensureDemoSession();
  const emit = () => callback(localStorage.getItem('aiwebvideo_token') ? demoUser : null);
  emit();
  window.addEventListener('aiwebvideo-auth-changed', emit);
  return () => window.removeEventListener('aiwebvideo-auth-changed', emit);
}

export async function getIdToken() {
  ensureDemoSession();
  return localStorage.getItem('aiwebvideo_token');
}
