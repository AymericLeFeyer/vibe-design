// Cadre d'app : barre latérale (ordinateur), en-tête et barre du bas (téléphone), état des sources.
import { createContext, useCallback, useContext, useEffect, useId, useState, type ComponentType, type CSSProperties, type ReactNode } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { ChevronDown, Menu, PanelLeftClose, PanelLeftOpen, RefreshCw, X } from 'lucide-react';
import { ago, cx } from './format';
import { storeKey } from './config';
import { installHudGhosts } from './hud';
import { ThemeToggle } from './theme';

export interface NavItem {
  to: string;
  label: string;
  /** libellé court pour la barre du bas */
  short?: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
  end?: boolean;
  /** sur téléphone : dans la barre du bas (défaut), en icône dans l'en-tête, ou dans le menu « Plus » de la barre du bas */
  mobile?: 'bar' | 'header' | 'more';
  /** barre latérale : en bas de la liste, juste au-dessus du bloc des sources (Réglages) */
  bottom?: boolean;
  /** barre latérale et menu « Plus » : sous-titre de la famille ; il s'affiche devant la première entrée d'une nouvelle famille */
  group?: string;
  /** sous-pages, affichées sous l'entrée quand on est dans sa section (et en pastilles en haut de page sur téléphone) */
  children?: Omit<NavItem, 'children' | 'end'>[];
}

export interface Brand { name: string; tagline: string; icon: string }

/** Barre latérale repliée (icônes seules) : les blocs d'état n'y gardent que leurs voyants. */
const Rail = createContext(false);

/**
 * La mise en page de toutes les apps. Les pages s'affichent dans `children`, ou dans <Outlet /> (routes imbriquées).
 * `sidebar` : bloc d'état en bas de la barre latérale (sources, position…), au-dessus du thème.
 * `actions` : boutons de l'en-tête sur téléphone (rafraîchir…).
 * `more` : contenu ajouté sous les liens du menu « Plus » sur téléphone (réglages d'affichage, déconnexion…).
 * La barre latérale se replie (bouton en bas, choix retenu sur l'appareil) : logo, icônes des entrées, titres de famille
 * abrégés, voyants. La largeur courante est dans la variable CSS `--vibe-side` (pour un élément fixe : `md:left-(--vibe-side)`).
 */
export function AppShell({ brand, nav, sidebar, actions, more, bleed = false, children }: {
  brand: Brand; nav: NavItem[]; sidebar?: ReactNode; actions?: ReactNode; more?: ReactNode;
  /** page plein cadre (une scène, une carte) : ni marge ni largeur maximale, toute la hauteur sur grand écran */
  bleed?: boolean;
  children?: ReactNode;
}) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(installHudGhosts, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  const bar = nav.filter((n) => (n.mobile ?? 'bar') === 'bar');
  const header = nav.filter((n) => n.mobile === 'header');
  const extra = nav.filter((n) => n.mobile === 'more');
  const inside = (n: NavItem) => n.to !== '/' && (pathname === n.to || pathname.startsWith(n.to + '/'));
  const section = nav.find((n) => n.children?.length && inside(n));
  // familles du menu repliées (barre latérale seulement), retenues sur l'appareil ; repliée, une famille garde visible l'écran ouvert
  const foldKey = storeKey('nav:folded');
  const [folded, setFolded] = useState<string[]>(() => { try { return JSON.parse(localStorage.getItem(foldKey) ?? '[]'); } catch { return []; } });
  const toggleFamily = (g: string) => setFolded((f) => {
    const next = f.includes(g) ? f.filter((x) => x !== g) : [...f, g];
    localStorage.setItem(foldKey, JSON.stringify(next));
    return next;
  });
  // barre latérale repliée : icônes seules, retenue sur l'appareil
  const railKey = storeKey('nav:rail');
  const [rail, setRail] = useState(() => localStorage.getItem(railKey) === '1');
  const toggleRail = () => setRail((r) => { localStorage.setItem(railKey, r ? '0' : '1'); return !r; });
  const current = (n: NavItem) => (n.end || n.to === '/' ? pathname === n.to : inside(n));
  const sideLink = (active: boolean, sub?: boolean, small?: boolean) => cx('group flex items-center gap-3 whitespace-nowrap rounded-md text-sm transition',
    small ? cx('justify-center px-0', sub ? 'py-1.5' : 'py-2') : sub ? 'px-3 py-1.5 pl-10 text-[13px]' : 'px-3 py-2',
    active ? 'bg-hud/10 text-hud shadow-[inset_2px_0_0_var(--hud)]' : 'text-muted hover:bg-panel-2 hover:text-text');
  return (
    <div className="min-h-dvh transition-[padding] duration-200 ease-out md:pl-(--vibe-side)" style={{ '--vibe-side': rail ? '4rem' : '14rem' } as CSSProperties}>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-(--vibe-side) flex-col overflow-hidden border-r border-line bg-overlay/90 pt-[env(safe-area-inset-top)] backdrop-blur transition-[width] duration-200 ease-out md:flex">
        <div className={cx('flex items-center gap-2.5 pb-6 pt-6', rail ? 'justify-center px-0' : 'px-5')} title={rail ? brand.name : undefined}>
          <img src={brand.icon} alt="" className="h-8 w-8 shrink-0" />
          {!rail && (
            <div className="min-w-0 whitespace-nowrap">
              <div className="font-display text-lg font-semibold uppercase leading-none tracking-tight glow">{brand.name}</div>
              <div className="label mt-1 !text-[9px]">{brand.tagline}</div>
            </div>
          )}
        </div>
        <nav className={cx('flex flex-1 flex-col gap-0.5 overflow-y-auto overflow-x-hidden pb-3', rail ? 'px-2' : 'px-3')} aria-label="Navigation principale">
          {[...nav.filter((n) => !n.bottom), ...nav.filter((n) => n.bottom)].map((n, i, all) => (
            <div key={n.to} className={cx('flex flex-col gap-0.5', n.bottom && !all[i - 1]?.bottom && 'mt-auto pt-3')}>
              {n.group && n.group !== all[i - 1]?.group && (
                <button type="button" onClick={() => toggleFamily(n.group!)} aria-expanded={!folded.includes(n.group)} aria-label={rail ? n.group : undefined} title={rail ? n.group : undefined}
                  className={cx('group/family label flex items-center gap-1.5 whitespace-nowrap rounded-md pb-1 !text-[9.5px] transition hover:!text-text', rail ? 'justify-center px-0' : 'px-3 text-left', i > 0 && 'pt-3')}>
                  <span>{rail ? n.group.slice(0, 3) : n.group}</span>
                  {!rail && <ChevronDown size={12} className={cx('ml-auto transition-[transform,opacity]', folded.includes(n.group) ? '-rotate-90 opacity-100' : 'opacity-0 group-hover/family:opacity-100')} />}
                </button>
              )}
              {!(n.group && folded.includes(n.group) && !current(n)) && <NavLink to={n.to} end={n.end} aria-label={rail ? n.label : undefined} title={rail ? n.label : undefined}
                className={({ isActive }) => sideLink(isActive && !(n.children?.length && section === n && pathname !== n.to), false, rail)}>
                <n.icon size={16} strokeWidth={1.8} />
                {!rail && n.label}
              </NavLink>}
              {section === n && n.children!.map((c) => (
                <NavLink key={c.to} to={c.to} aria-label={rail ? c.label : undefined} title={rail ? c.label : undefined} className={({ isActive }) => sideLink(isActive, true, rail)}>
                  {rail ? <c.icon size={14} strokeWidth={1.8} /> : c.label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>
        <div className={cx('border-t border-line py-4 text-[11px] text-muted', rail ? 'px-2' : 'space-y-2 px-5')}>
          <Rail.Provider value={rail}>
            {/* replié, un contenu propre à l'app n'y garde que ses icônes (textes à taille nulle) */}
            {sidebar && (rail ? <div className="flex flex-col items-center gap-2.5 pb-3 [&_*]:!gap-0 [&_*:not([data-rail])]:!text-[0px]">{sidebar}</div> : sidebar)}
          </Rail.Provider>
          <div className={cx('flex items-center gap-2', rail ? 'flex-col gap-3' : 'pt-1')}>
            {!rail && <span className="label !text-[9.5px]">Thème</span>}
            <ThemeToggle className={rail ? undefined : 'ml-auto'} size={15} />
            <button type="button" onClick={toggleRail} aria-label={rail ? 'Déplier la barre latérale' : 'Replier la barre latérale'} title={rail ? 'Déplier' : 'Replier'}
              className="text-muted transition hover:text-hud">
              {rail ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}
            </button>
          </div>
        </div>
      </aside>

      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-line bg-bg/85 px-4 pb-3 pt-[calc(1.25rem+env(safe-area-inset-top))] backdrop-blur md:hidden">
        <img src={brand.icon} alt="" className="h-7 w-7" />
        <span className="font-display text-base font-semibold uppercase tracking-tight glow">{brand.name}</span>
        <div className="ml-auto flex items-center gap-3 [&_svg]:h-[18px] [&_svg]:w-[18px]">
          {actions}
          <ThemeToggle />
          {header.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} aria-label={label} title={label} className={({ isActive }) => (isActive ? 'text-hud' : 'text-muted')}><Icon size={18} /></NavLink>
          ))}
        </div>
      </header>

      <main className={bleed ? 'h-[calc(100dvh-4.5rem)] pb-[calc(4rem+env(safe-area-inset-bottom))] md:h-dvh md:pb-0' : 'mx-auto max-w-[1400px] px-3 pb-28 pt-5 md:px-8 md:pb-10 md:pt-8'}>
        {section && (
          <nav className="-mx-3 mb-4 flex gap-1.5 overflow-x-auto px-3 md:hidden" aria-label={section.label}>
            {section.children!.map((c) => (
              <NavLink key={c.to} to={c.to} className={({ isActive }) => cx('flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] transition',
                isActive ? 'border-hud/60 bg-hud/10 text-hud' : 'border-line text-muted')}>
                <c.icon size={14} />{c.label}
              </NavLink>
            ))}
          </nav>
        )}
        {children ?? <Outlet />}
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-overlay/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden" aria-label="Navigation">
        {bar.map(({ to, label, short, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}
            className={({ isActive }) => cx('flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[10px]', isActive ? 'text-hud' : 'text-muted')}>
            <Icon size={19} strokeWidth={1.8} />
            <span className="max-w-full truncate">{short ?? label}</span>
          </NavLink>
        ))}
        {(extra.length > 0 || more) && (
          <button type="button" onClick={() => setOpen(true)} className="flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[10px] text-muted">
            <Menu size={19} strokeWidth={1.8} />Plus
          </button>
        )}
      </nav>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end bg-black/50 backdrop-blur-sm md:hidden" onClick={() => setOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="Plus" className="hud-pop relative w-full p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center">
              <span className="label">Plus</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Fermer" className="ml-auto text-muted hover:text-text"><X size={18} /></button>
            </div>
            <div className="grid gap-0.5">
              {extra.map((n) => [n, ...(n.children ?? [])]).flat().map(({ to, label, icon: Icon, group }, i, all) => (
                <div key={to} className="contents">
                  {group && group !== all[i - 1]?.group && <div className={cx('label px-3 pb-1 !text-[9.5px]', i > 0 && 'pt-2')}>{group}</div>}
                  <NavLink to={to} className={({ isActive }) => sideLink(isActive)}><Icon size={16} strokeWidth={1.8} />{label}</NavLink>
                </div>
              ))}
            </div>
            {more && <div className="mt-3 space-y-3 border-t border-line pt-3">{more}</div>}
          </div>
        </div>
      )}
    </div>
  );
}

/** Les voyants des lignes d'une section remontent jusqu'à son titre. */
const Report = createContext<((id: string, tone: Tone | null) => void) | null>(null);

/**
 * Section du bas de la barre latérale (ex. Sources), repliable (repliée par défaut, le choix reste sur l'appareil).
 * Devant le titre, un voyant résume ses lignes : vert si tout va bien, orange si au moins une est en retard,
 * rouge si au moins une est en erreur (les sources non branchées ne comptent pas).
 */
export function SidebarSection({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  const key = storeKey(`section:${title}`);
  const [open, setOpen] = useState(() => localStorage.getItem(key) === 'open');
  const [tones, setTones] = useState<Record<string, Tone | null>>({});
  const report = useCallback((id: string, tone: Tone | null) => setTones((t) => (t[id] === tone ? t : { ...t, [id]: tone })), []);
  const all = Object.values(tones).filter((t): t is Tone => !!t && t !== 'off' && t !== 'info');
  const tone: Tone | null = !all.length ? null : all.includes('bad') ? 'bad' : all.includes('warn') ? 'warn' : 'good';
  const toggle = () => setOpen((o) => { localStorage.setItem(key, o ? 'closed' : 'open'); return !o; });
  const rail = useContext(Rail);
  const said = tone === 'good' ? 'tout va bien' : tone === 'warn' ? 'au moins une source en retard' : tone === 'bad' ? 'au moins une source en erreur' : null;
  // replié : le voyant seul (ou les 3 premières lettres du titre s'il n'y en a pas) ; les lignes restent montées pour remonter leur état
  if (rail) return (
    <Report.Provider value={report}>
      <span className="flex h-4 items-center justify-center" title={said ? `${title} : ${said}` : title}>
        {tone ? <span className={cx('h-2 w-2 rounded-full', DOT[tone], tone !== 'good' && 'pulse')} /> : <span data-rail className="label !text-[9.5px]">{title.slice(0, 3)}</span>}
      </span>
      <div className="hidden">{children}</div>
    </Report.Provider>
  );
  return (
    <Report.Provider value={report}>
      <div className="flex items-center gap-2 pt-1 first:pt-0">
        <button type="button" onClick={toggle} aria-expanded={open} className="flex min-w-0 flex-1 items-center gap-2 text-left">
          {tone && <span className={cx('h-2 w-2 shrink-0 rounded-full', DOT[tone], tone !== 'good' && 'pulse')} title={tone === 'good' ? 'Tout va bien' : tone === 'warn' ? 'Au moins une source en retard' : 'Au moins une source en erreur'} />}
          <span className="label !text-[9.5px] !text-text/70">{title}</span>
          <ChevronDown size={12} className={cx('text-faint transition-transform', !open && '-rotate-90')} />
        </button>
        {action && <span className="ml-auto">{action}</span>}
      </div>
      <div className={open ? 'contents' : 'hidden'}>{children}</div>
    </Report.Provider>
  );
}

export type Tone = 'good' | 'warn' | 'bad' | 'off' | 'info';
const DOT: Record<Tone, string> = { good: 'bg-good', warn: 'bg-warn', bad: 'bg-bad', off: 'bg-faint', info: 'bg-hud' };

/** Une ligne d'état : voyant, nom, valeur à droite. */
export function StatusRow({ label, value, tone = 'off', pulse, title, valueClass }: {
  label: ReactNode; value: ReactNode; tone?: Tone; pulse?: boolean; title?: string; valueClass?: string;
}) {
  // barre repliée : le voyant seul, le détail au survol
  if (useContext(Rail)) return (
    <span className="flex h-4 items-center justify-center" title={title ?? (typeof label === 'string' && (typeof value === 'string' || typeof value === 'number') ? `${label} : ${value}` : undefined)}>
      <span className={cx('h-1.5 w-1.5 rounded-full', DOT[tone], pulse && 'pulse')} />
    </span>
  );
  return (
    <div className="flex items-center gap-2" title={title}>
      <span className={cx('h-1.5 w-1.5 shrink-0 rounded-full', DOT[tone], pulse && 'pulse')} />
      <span className="min-w-0 truncate text-text/75">{label}</span>
      <span className={cx('ml-auto shrink-0 whitespace-nowrap num', valueClass)}>{value}</span>
    </div>
  );
}

/**
 * Une source de données : dernier relevé réussi (« 3 min »), voyant vert, orange au-delà de `stale` ms,
 * rouge si la dernière tentative a échoué (l'erreur s'affiche au survol), gris si la source n'est pas branchée.
 */
export function SourceRow({ label, at, error, configured = true, stale }: {
  label: string; at?: number | null; error?: string | null; configured?: boolean; stale: number;
}) {
  const tone: Tone = !configured ? 'off' : error ? 'bad' : at && Date.now() - at < stale ? 'good' : 'warn';
  const text = !configured ? 'non branché' : error ? 'erreur' : at ? ago(at).replace('il y a ', '') : '—';
  const report = useContext(Report);
  const id = useId();
  useEffect(() => { report?.(id, tone); return () => report?.(id, null); }, [report, id, tone]);
  return <StatusRow label={label} value={text} tone={tone} pulse={tone === 'good'} valueClass={error ? 'text-bad' : undefined}
    title={error ? `Erreur : ${error}` : at ? new Date(at).toLocaleString('fr-FR') : undefined} />;
}

/** Lance `run` (qui lève une erreur en cas d'échec), recharge toutes les données affichées et le dit dans un toast. */
export function RefreshButton({ run, title = 'Rafraîchir les données', size = 13, className }: { run: () => Promise<unknown>; title?: string; size?: number; className?: string }) {
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const click = async () => {
    if (busy) return;
    setBusy(true);
    try {
      await run();
      toast.success('Données à jour');
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      await qc.invalidateQueries();
      setBusy(false);
    }
  };
  return (
    <button type="button" onClick={click} disabled={busy} aria-label={title} title={title}
      className={cx('text-muted transition hover:text-hud disabled:opacity-60', className)}>
      <RefreshCw size={size} className={busy ? 'animate-spin' : ''} />
    </button>
  );
}

/** Lance plusieurs synchros en parallèle et remonte la première erreur (pour RefreshButton). */
export async function allOrFirstError(tasks: Promise<unknown>[]) {
  const r = await Promise.allSettled(tasks);
  const err = r.find((x): x is PromiseRejectedResult => x.status === 'rejected');
  if (err) throw err.reason;
}
