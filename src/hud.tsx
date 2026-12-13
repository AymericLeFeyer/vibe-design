// Pièces « HUD » des centres de contrôle : fenêtre projetée (// TITRE, crochets, état), mesure, pastille d'état,
// cadran d'indice (0–100) et fermeture au clic en dehors. Mêmes rendus dans toutes les apps.
import { useEffect, useRef, useState, type CSSProperties, type ComponentType, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { cx } from './format';

/** État d'un sujet : vert (bien / normal), jaune (à surveiller), rouge (alerte), gris (pas de donnée). */
export type Tone = 'good' | 'ok' | 'warn' | 'bad' | 'none';
export const STATUS: Record<Tone, string> = { good: 'var(--good)', ok: 'var(--good)', warn: 'var(--warn)', bad: 'var(--bad)', none: 'var(--faint)' };
export const STATUS_WORD: Record<Tone, string> = { good: 'Bien', ok: 'Normal', warn: 'À surveiller', bad: 'Alerte', none: 'Pas de donnée' };

/**
 * Ferme au clic en dehors et à Échap. Sur « click » (pas « pointerdown ») : le clic qui ferme une carte atteint d'abord
 * sa cible, même si la fermeture fait bouger la page (sinon une carte ouverte ailleurs « mangeait » ce clic).
 */
export function useDismiss<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  const cb = useRef(close);
  cb.current = close;
  useEffect(() => {
    if (!open) return;
    const down = (e: MouseEvent) => { if (ref.current && e.target instanceof Node && e.target.isConnected && !ref.current.contains(e.target)) cb.current(); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') cb.current(); };
    document.addEventListener('click', down);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('click', down); document.removeEventListener('keydown', key); };
  }, [open]);
  return ref;
}

/** Pastille d'état ; elle pulse en jaune et en rouge. */
export function StatusDot({ tone, size = 8 }: { tone: Tone; size?: number }) {
  const c = STATUS[tone];
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      {(tone === 'bad' || tone === 'warn') && <span className="ping absolute inset-0 rounded-full" style={{ background: c }} />}
      <span className="relative rounded-full" style={{ width: size, height: size, background: c, boxShadow: `0 0 8px ${c}` }} />
    </span>
  );
}

/** Le cadre : coins coupés, crochets, en-tête « // TITRE » et état. */
export function HudPop({ title, color = 'var(--hud)', tone, word, icon: Icon, onClose, className, style, children, onMouseEnter, onMouseLeave }: {
  title: string; color?: string; tone?: Tone; word?: string; icon?: ComponentType<{ size?: number; style?: CSSProperties }>; onClose?: () => void;
  className?: string; style?: CSSProperties; children: ReactNode; onMouseEnter?: () => void; onMouseLeave?: () => void;
}) {
  return (
    <div role="dialog" aria-label={title} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} className={cx('hud-pop z-30 max-w-[calc(100vw-24px)] p-3.5', !/(^|\s)w-/.test(className ?? '') && 'w-[340px]', !/\b(absolute|fixed)\b/.test(className ?? '') && 'relative', className)} style={{ ...style, ['--c' as string]: color }}>
      <span className="hud-corner right-1 top-1 border-r-[1.5px] border-t-[1.5px]" />
      <span className="hud-corner bottom-1 left-1 border-b-[1.5px] border-l-[1.5px]" />
      <div className="relative mb-2.5 flex items-center gap-2 border-b pb-2" style={{ borderColor: `color-mix(in srgb, ${color} 25%, transparent)` }}>
        {Icon && <Icon size={14} style={{ color }} />}
        <span className="label truncate !text-[10px]" style={{ color }}>// {title}</span>
        {tone && (
          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider" style={{ color: STATUS[tone] }}>
            <StatusDot tone={tone} size={6} />{word ?? STATUS_WORD[tone]}
          </span>
        )}
        {onClose && <button type="button" className={cx('text-faint hover:text-text', !tone && 'ml-auto')} aria-label="Fermer" onClick={onClose}><X size={14} /></button>}
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

const where = new WeakMap<Element, DOMRect>();
let ghosts = false;
/**
 * Animation de fermeture des fenêtres HUD (`.hud-pop`), où qu'elles soient : à chaque clic, touche ou survol, la place
 * des fenêtres ouvertes est notée ; quand une fenêtre quitte la page, une copie inerte reste à cet endroit, refait
 * l'ouverture à l'envers puis disparaît. Rien à faire dans les apps : AppShell l'installe une fois.
 */
export function installHudGhosts() {
  if (ghosts || typeof document === 'undefined') return;
  ghosts = true;
  const note = () => document.querySelectorAll('.hud-pop:not(.hud-ghost)').forEach((el) => where.set(el, el.getBoundingClientRect()));
  for (const t of ['pointerdown', 'click', 'keydown', 'pointerover', 'pointerout']) document.addEventListener(t, note, true);
  new MutationObserver((records) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (const r of records) r.removedNodes.forEach((n) => {
      if (!(n instanceof Element) || n.isConnected) return;
      const pops = n.matches('.hud-pop') ? [n] : [...n.querySelectorAll('.hud-pop')];
      for (const el of pops) {
        const rect = where.get(el);
        if (!rect || !rect.width || el.classList.contains('hud-ghost')) continue;
        const g = el.cloneNode(true) as HTMLElement;
        g.classList.add('hud-ghost');
        g.removeAttribute('role');
        g.setAttribute('aria-hidden', 'true');
        g.querySelectorAll('[id]').forEach((x) => x.removeAttribute('id'));
        Object.assign(g.style, { position: 'fixed', inset: 'auto', left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, margin: '0', zIndex: '60', maxWidth: 'none' });
        document.body.appendChild(g);
        const done = () => g.remove();
        g.addEventListener('animationend', (e) => { if (e.target === g) done(); });
        setTimeout(done, 400);
      }
    });
  }).observe(document.body, { childList: true, subtree: true });
}

/** Une mesure dans une fenêtre HUD. */
export function HudStat({ label, value, color }: { label: string; value: ReactNode; color?: string }) {
  return (
    <div className="min-w-0">
      <div className="label !text-[9px]">{label}</div>
      <div className="num truncate text-lg font-semibold leading-tight" style={color ? { color } : undefined}>{value}</div>
    </div>
  );
}

/** Cadran d'indice (0–max, 100 par défaut), graduations allumées jusqu'à la valeur. */
export function Gauge({ value, max = 100, color, size = 132, label, display, sub }: {
  value: number | null | undefined; max?: number; color: string; size?: number; label: string; display?: string; sub?: ReactNode;
}) {
  const r = size / 2 - 10, c = 2 * Math.PI * r;
  const arc = 0.78; // le cadran fait 280°
  const p = value === null || value === undefined ? 0 : Math.max(0, Math.min(1, value / max));
  const ticks = Array.from({ length: 29 }, (_, i) => i / 28);
  return (
    <div className="flex flex-col items-center" role="img" aria-label={`${label} : ${display ?? value ?? 'pas de donnée'}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
        <g transform={`rotate(${90 + (1 - arc) * 180} ${size / 2} ${size / 2})`}>
          {ticks.map((t) => {
            const a = t * arc * 2 * Math.PI;
            const r1 = r + 6, r2 = r + (t * 28 % 7 === 0 ? 10 : 8);
            return <line key={t} x1={size / 2 + r1 * Math.cos(a)} y1={size / 2 + r1 * Math.sin(a)} x2={size / 2 + r2 * Math.cos(a)} y2={size / 2 + r2 * Math.sin(a)}
              stroke={t <= p ? color : 'var(--line)'} strokeWidth={1.2} opacity={t <= p ? 0.9 : 0.8} />;
          })}
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--line-soft)" strokeWidth={7} strokeDasharray={`${c * arc} ${c}`} strokeLinecap="round" />
          {p > 0 && (
            <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={7} strokeLinecap="round"
              strokeDasharray={`${c * arc * p} ${c}`} style={{ filter: `drop-shadow(0 0 6px ${color})`, transition: 'stroke-dasharray .8s ease' }} />
          )}
        </g>
        <text x="50%" y="48%" textAnchor="middle" dominantBaseline="middle" className="num" fill="var(--text)" fontSize={size * 0.24} fontWeight={600}>
          {display ?? (value === null || value === undefined ? '—' : Math.round(value))}
        </text>
        <text x="50%" y="68%" textAnchor="middle" className="label" fill="var(--muted)" style={{ fontSize: 9.5 }}>{label}</text>
      </svg>
      {sub && <div className="-mt-2 text-center text-xs text-muted">{sub}</div>}
    </div>
  );
}

/**
 * « En bref » : une pastille par sujet, rouge / jaune / vert, avec sa phrase. La première prend toute la largeur.
 * `on` : pastille allumée (ex. son sujet est montré sur le scan voisin).
 */
export function BriefTag({ icon: Icon, label, tone, word, text, color, on, wide, onClick, onMouseEnter, onMouseLeave, onPointerDown }: {
  icon: ComponentType<{ size?: number; className?: string; style?: CSSProperties }>; label: string; tone: Tone; word?: string; text?: ReactNode; color: string;
  on?: boolean; wide?: boolean; onClick?: () => void; onMouseEnter?: () => void; onMouseLeave?: () => void; onPointerDown?: (e: React.PointerEvent) => void;
}) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onPointerDown={onPointerDown}
      className={cx('hud-tag flex items-start gap-3 rounded-md px-3.5 py-3 text-left', wide && 'sm:col-span-2')} data-on={!!on}
      style={{ ['--c' as string]: on ? color : STATUS[tone] }}>
      <Icon size={18} className="mt-0.5 shrink-0" style={{ color }} />
      <span className="min-w-0 flex-1">
        {/* l'état passe à la ligne s'il n'y a pas la place à côté du titre (jamais par-dessus la pastille voisine) */}
        <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="min-w-0 text-sm font-semibold">{label}</span>
          <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-[10px] uppercase tracking-wider" style={{ color: STATUS[tone] }}>
            <StatusDot tone={tone} size={7} />{word ?? STATUS_WORD[tone]}
          </span>
        </span>
        {text && <span className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-muted">{text}</span>}
      </span>
    </button>
  );
}

/** Fond d'un scan : grille estompée vers les bords et ligne de balayage qui descend. */
export function ScanBackdrop({ label }: { label?: string }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(var(--line-soft)_1px,transparent_1px),linear-gradient(90deg,var(--line-soft)_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full overflow-hidden"><div className="scanline h-24 w-full" /></div>
      {label && <div className="label absolute left-4 top-3 z-10 !text-hud/80">{label}</div>}
    </>
  );
}

export interface IndexItem {
  key: string; label: string; value: number | null | undefined; color: string; display?: string;
  /** titre de la carte (défaut : le libellé) */
  title?: string;
  /** la carte au clic : ce que mesure l'indice et comment il est calculé, avec les chiffres du moment */
  explain: ReactNode;
}

/**
 * « Indices » : des cadrans sur 3 colonnes, sans texte dessous ; un clic sur un cadran ouvre par-dessus sa carte HUD (le bloc peut grandir, jamais rétrécir)
 * (comme les pastilles « En bref ») qui explique le calcul du score ; la croix, Échap ou un clic ailleurs la referment.
 */
export function Indices({ items, size = 104 }: { items: IndexItem[]; size?: number }) {
  const [open, setOpen] = useState<string | null>(null);
  const box = useDismiss<HTMLDivElement>(open !== null, () => setOpen(null));
  const it = items.find((i) => i.key === open);
  return (
    <div ref={box} className="grid">
      {/* cadrans et carte dans la même case : la carte prend au moins la place des cadrans (le bloc ne rétrécit jamais), plus si son texte est long */}
      <div className={cx('grid grid-cols-3 gap-x-2 gap-y-3 [grid-area:1/1]', it && 'invisible')} aria-hidden={!!it}>
        {items.map((i) => (
          <button key={i.key} type="button" title={`${i.label} : comment c'est calculé`} onClick={() => setOpen(i.key)} tabIndex={it ? -1 : 0}
            className="rounded-md transition hover:bg-panel-2/60 focus-visible:bg-panel-2/60">
            <Gauge label={i.label} value={i.value} color={i.color} size={size} display={i.display} />
          </button>
        ))}
      </div>
      {it && (
        <HudPop title={it.title ?? it.label} color={it.color} onClose={() => setOpen(null)} className="w-auto max-w-none [grid-area:1/1]">
          <div className="mb-2 flex items-baseline gap-2">
            <span className="num text-3xl font-semibold" style={{ color: it.color }}>{it.display ?? (it.value == null ? '—' : Math.round(it.value))}</span>
            {it.display == null && it.value != null && <span className="text-[11px] text-muted">/ 100</span>}
          </div>
          <div className="space-y-2 text-[12.5px] leading-snug text-muted [&_b]:font-semibold [&_b]:text-text">{it.explain}</div>
        </HudPop>
      )}
    </div>
  );
}
