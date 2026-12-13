// Cadre d'app : barre latérale (ordinateur), en-tête et barre du bas (téléphone), état des sources.
import { useState, type ComponentType, type ReactNode } from 'react';
import { NavLink, Outlet } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { RefreshCw } from 'lucide-react';
import { ago, cx } from './format';
import { ThemeToggle } from './theme';

export interface NavItem {
  to: string;
  label: string;
  /** libellé court pour la barre du bas */
  short?: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
  end?: boolean;
  /** sur téléphone : dans la barre du bas (défaut) ou en icône dans l'en-tête */
  mobile?: 'bar' | 'header';
}

export interface Brand { name: string; tagline: string; icon: string }

/**
 * La mise en page de toutes les apps. Les pages s'affichent dans <Outlet /> (routes imbriquées).
 * `sidebar` : bloc d'état en bas de la barre latérale (sources, position…), au-dessus du thème.
 * `actions` : boutons de l'en-tête sur téléphone (rafraîchir…).
 */
export function AppShell({ brand, nav, sidebar, actions }: { brand: Brand; nav: NavItem[]; sidebar?: ReactNode; actions?: ReactNode }) {
  const bar = nav.filter((n) => (n.mobile ?? 'bar') === 'bar');
  const header = nav.filter((n) => n.mobile === 'header');
  return (
    <div className="min-h-dvh md:pl-56">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 flex-col border-r border-line bg-overlay/90 pt-[env(safe-area-inset-top)] backdrop-blur md:flex">
        <div className="flex items-center gap-2.5 px-5 pb-6 pt-6">
          <img src={brand.icon} alt="" className="h-8 w-8" />
          <div>
            <div className="font-display text-lg font-semibold uppercase leading-none tracking-tight glow">{brand.name}</div>
            <div className="label mt-1 !text-[9px]">{brand.tagline}</div>
          </div>
        </div>
        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-3">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => cx('group flex items-center gap-3 rounded-md px-3 py-2 text-sm transition',
                isActive ? 'bg-hud/10 text-hud shadow-[inset_2px_0_0_var(--hud)]' : 'text-muted hover:bg-panel-2 hover:text-text')}>
              <Icon size={16} strokeWidth={1.8} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-2 border-t border-line px-5 py-4 text-[11px] text-muted">
          {sidebar}
          <div className="flex items-center gap-2 pt-1">
            <span className="label !text-[9.5px]">Thème</span>
            <ThemeToggle className="ml-auto" size={15} />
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

      <main className="mx-auto max-w-[1400px] px-3 pb-28 pt-5 md:px-8 md:pb-10 md:pt-8">
        <Outlet />
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-overlay/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden">
        {bar.map(({ to, label, short, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end}
            className={({ isActive }) => cx('flex min-w-0 flex-1 flex-col items-center gap-0.5 py-2 text-[10px]', isActive ? 'text-hud' : 'text-muted')}>
            <Icon size={19} strokeWidth={1.8} />
            <span className="max-w-full truncate">{short ?? label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

/** Titre de section du bas de la barre latérale, avec une action à droite (ex. rafraîchir). */
export function SidebarSection({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <>
      <div className="flex items-center gap-2 pt-1 first:pt-0">
        <span className="label !text-[9.5px] !text-text/70">{title}</span>
        {action && <span className="ml-auto">{action}</span>}
      </div>
      {children}
    </>
  );
}

export type Tone = 'good' | 'warn' | 'bad' | 'off' | 'info';
const DOT: Record<Tone, string> = { good: 'bg-good', warn: 'bg-warn', bad: 'bg-bad', off: 'bg-faint', info: 'bg-hud' };

/** Une ligne d'état : voyant, nom, valeur à droite. */
export function StatusRow({ label, value, tone = 'off', pulse, title, valueClass }: {
  label: ReactNode; value: ReactNode; tone?: Tone; pulse?: boolean; title?: string; valueClass?: string;
}) {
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
