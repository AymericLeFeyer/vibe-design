// Thème : système (par défaut), sombre ou clair. Le choix reste sur l'appareil.
import { useEffect, useSyncExternalStore } from 'react';
import { Toaster } from 'sonner';
import { Monitor, Moon, Sun } from 'lucide-react';
import { THEME_COLOR, themeKey } from './config';
import { cx } from './format';
import { Segmented } from './ui';

export type ThemePref = 'system' | 'dark' | 'light';
export type Theme = 'dark' | 'light';
const mq = () => window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set<() => void>();

export const getPref = (): ThemePref => {
  const v = localStorage.getItem(themeKey());
  return v === 'dark' || v === 'light' ? v : 'system';
};
const resolve = (p: ThemePref): Theme => (p === 'system' ? (mq().matches ? 'dark' : 'light') : p);

function apply() {
  const t = resolve(getPref());
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[t]);
  listeners.forEach((l) => l());
}

export function setPref(p: ThemePref) {
  if (p === 'system') localStorage.removeItem(themeKey()); else localStorage.setItem(themeKey(), p);
  apply();
}

const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

/** Préférence et thème effectif ; suit le changement de thème du système en direct. */
export function useTheme() {
  const pref = useSyncExternalStore(subscribe, getPref);
  const theme = useSyncExternalStore(subscribe, () => resolve(getPref()));
  useEffect(() => {
    const m = mq();
    const on = () => { if (getPref() === 'system') apply(); };
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return { pref, theme, setPref };
}

/** Choix du thème : système, sombre ou clair (réglages). */
export function ThemePicker() {
  const { pref, setPref } = useTheme();
  return (
    <Segmented label="Thème" value={pref} onChange={setPref}
      options={[{ value: 'system', label: 'Système', icon: Monitor }, { value: 'dark', label: 'Sombre', icon: Moon }, { value: 'light', label: 'Clair', icon: Sun }]} />
  );
}

/** Bouton compact qui fait tourner Système → Sombre → Clair. */
export function ThemeToggle({ className, size = 18 }: { className?: string; size?: number }) {
  const { pref, setPref } = useTheme();
  const next: Record<ThemePref, ThemePref> = { system: 'dark', dark: 'light', light: 'system' };
  const Icon = pref === 'system' ? Monitor : pref === 'dark' ? Moon : Sun;
  const name = pref === 'system' ? 'système' : pref === 'dark' ? 'sombre' : 'clair';
  return (
    <button type="button" onClick={() => setPref(next[pref])} className={cx('text-muted transition hover:text-text', className)} aria-label={`Thème ${name}, changer`} title={`Thème ${name}`}>
      <Icon size={size} />
    </button>
  );
}

/** Notifications (toasts) aux couleurs du thème, au-dessus de la barre du bas sur téléphone. */
export function VibeToaster() {
  const { theme } = useTheme();
  return <Toaster position="bottom-center" theme={theme} richColors closeButton offset={{ bottom: 24 }} mobileOffset={{ bottom: 84 }} />;
}
