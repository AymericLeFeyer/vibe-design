// Briques d'interface : panneau, tuile chiffrée, en-tête de page, sélecteur segmenté, messages.
import { useEffect, useState, type ComponentType, type ReactNode } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { cx } from './format';

/** Panneau HUD : titre en petites capitales, trait de couleur optionnel, actions à droite. */
export function Panel({ title, right, children, className, accent, id }: {
  title?: ReactNode; right?: ReactNode; children: ReactNode; className?: string; accent?: string; id?: string;
}) {
  return (
    <section id={id} className={cx('panel min-w-0 p-4', className)}>
      {(title || right) && (
        <header className="mb-3 flex items-center gap-2">
          {accent && <span className="h-3 w-[3px] shrink-0 rounded-full" style={{ background: accent, boxShadow: `0 0 8px ${accent}` }} />}
          {title && <h2 className="label min-w-0 truncate !text-[11px] !text-text/80">{title}</h2>}
          <div className="ml-auto flex shrink-0 items-center gap-2">{right}</div>
        </header>
      )}
      {children}
    </section>
  );
}

/** Tuile chiffrée : étiquette, grande valeur, ligne d'explication, contenu libre en dessous. */
export function Stat({ label, value, unit, color, sub, children, className }: {
  label: string; value: ReactNode; unit?: string; color?: string; sub?: ReactNode; children?: ReactNode; className?: string;
}) {
  return (
    <div className={cx('panel flex min-w-0 flex-col gap-1 p-3.5', className)}>
      <div className="label flex items-center gap-1.5">
        {color && <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />}
        <span className="truncate">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className="num text-2xl font-semibold text-text">{value}</span>
        {unit && <span className="text-xs text-muted">{unit}</span>}
      </div>
      {sub && <div className="text-xs text-muted">{sub}</div>}
      {children}
    </div>
  );
}

/**
 * En-tête commun à toutes les pages : nom de la page en petit, titre (ou jour, avec ses chevrons), réglages à droite.
 * DayBar l'utilise aussi : une page « du jour » et une page « sur une période » ont la même tête.
 */
export function PageHeader({ title, kicker, right }: { title: ReactNode; kicker?: ReactNode; right?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end gap-x-3 gap-y-2">
      <div className="min-w-0">
        {kicker && <div className="label !text-hud/80">{kicker}</div>}
        {typeof title === 'string' ? <h1 className="truncate text-2xl font-semibold text-text md:text-3xl">{title}</h1> : title}
      </div>
      {right && <div className="ml-auto flex flex-wrap items-center gap-2">{right}</div>}
    </div>
  );
}

export interface SegmentOption<T extends string | number> { value: T; label: ReactNode; icon?: ComponentType<{ size?: number }>; title?: string }

/** Sélecteur à boutons collés (période, granularité, thème…) : un seul style pour tous. */
export function Segmented<T extends string | number>({ options, value, onChange, label, size = 'sm' }: {
  options: SegmentOption<T>[]; value: T; onChange: (v: T) => void; label: string; size?: 'sm' | 'md';
}) {
  return (
    <div className="inline-flex shrink-0 rounded-md border border-line bg-panel p-0.5" role="group" aria-label={label}>
      {options.map((o) => {
        const on = o.value === value;
        const Icon = o.icon;
        return (
          <button key={String(o.value)} type="button" onClick={() => onChange(o.value)} aria-pressed={on} title={o.title}
            className={cx('inline-flex items-center gap-1.5 rounded transition', size === 'sm' ? 'num px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-[12px]',
              on ? 'bg-hud/15 text-hud shadow-[0_0_10px_color-mix(in_srgb,var(--hud)_20%,transparent)]' : 'text-muted hover:text-text')}>
            {Icon && <Icon size={13} />}{o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Notice({ tone = 'info', children, action }: { tone?: 'info' | 'warn'; children: ReactNode; action?: ReactNode }) {
  const warn = tone === 'warn';
  return (
    <div className={cx('flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm', warn ? 'border-warn/40 bg-warn/10 text-warn' : 'border-hud/30 bg-hud/5 text-hud')}>
      {warn ? <AlertTriangle size={16} className="shrink-0" /> : <Info size={16} className="shrink-0" />}
      <div className="min-w-0 flex-1 text-text/90">{children}</div>
      {action}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="flex min-h-24 items-center justify-center rounded-lg border border-dashed border-line px-4 py-6 text-center text-sm text-muted">{children}</div>;
}

/** Petit carré de couleur d'une série (légendes, infobulles). */
export const Swatch = ({ color }: { color: string }) => <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-sm" style={{ background: color }} />;

/** Suit une media query CSS (ex. « (min-width: 1024px) »). */
export function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}
