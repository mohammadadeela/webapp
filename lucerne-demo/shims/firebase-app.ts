export type FirebaseApp = Record<string, unknown>;
const apps: FirebaseApp[] = [];
export const initializeApp = (config: unknown) => { const app = { config }; apps.push(app); return app; };
export const getApps = () => apps;
