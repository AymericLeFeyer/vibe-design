import type { Plugin } from 'vite';
/** Réglages Vite de Vibe Design : thème posé avant le premier rendu, préférences rangées sous le nom de l'app. */
export function vibeDesign(options: { app: string; themeKey?: string; storagePrefix?: string; defaultDesign?: string }): Plugin;
