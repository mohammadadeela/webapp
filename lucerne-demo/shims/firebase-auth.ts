export type Auth = Record<string, unknown>;
export type ConfirmationResult = { confirm: (code: string) => Promise<any> };
export class GoogleAuthProvider {}
export class FacebookAuthProvider {}
export class RecaptchaVerifier { clear() {} }
export const getAuth = () => ({});
export const signInWithPopup = async () => ({ user: { email: "demo@lucerne.ps", displayName: "Lucerne Demo", getIdToken: async () => "demo-token" } });
export const getRedirectResult = async () => null;
export const signOut = async () => {};
export const signInWithPhoneNumber = async () => ({ confirm: async () => ({ user: { getIdToken: async () => "demo-token" } }) });
export const fetchSignInMethodsForEmail = async () => ["password"];
