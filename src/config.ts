// Réglages posés par le plugin Vite (vibe-design/vite) sur <html> avant le premier rendu.
const root = () => (typeof document === 'undefined' ? undefined : document.documentElement.dataset);

/** Clé du thème choisi sur l'appareil (ex. « screen-time-theme »). */
export const themeKey = () => root()?.vibeTheme || 'vibe-theme';
/** Préfixe des autres préférences gardées sur l'appareil (périodes affichées…). */
export const storeKey = (name: string) => `${root()?.vibeStore || 'vibe'}:${name}`;

export const THEME_COLOR = { dark: '#05080d', light: '#eef3f7' } as const;
