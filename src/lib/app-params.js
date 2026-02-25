// Local mode app params — no external services needed
export const appParams = {
  appId: 'tapcraft-studio-local',
  token: null,
  fromUrl: typeof window !== 'undefined' ? window.location.href : '',
  functionsVersion: 'local',
  appBaseUrl: typeof window !== 'undefined' ? window.location.origin : '',
};
