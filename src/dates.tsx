// Navigation dans le temps : période affichée (7 j, 30 j…) et jour affiché (chevrons, dans l'URL).
import { useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { storeKey } from './config';
import { addDays, dayLabel, longDate } from './format';
import { PageHeader, Segmented } from './ui';

export const PERIODS = [
  { days: 7, label: '7 J' },
  { days: 30, label: '30 J' },
  { days: 90, label: '90 J' },
  { days: 365, label: '1 AN' },
];

/** Période affichée par une page, mémorisée sur l'appareil. */
export function usePeriod(key: string, def = 30) {
  const k = storeKey(`period:${key}`);
  const [days, setDays] = useState<number>(() => Number(localStorage.getItem(k)) || def);
  return [days, (d: number) => { localStorage.setItem(k, String(d)); setDays(d); }] as const;
}
/** Bornes (incluses) des `days` derniers jours jusqu'à aujourd'hui. */
export const rangeFor = (today: string | undefined, days: number) => (today ? { from: addDays(today, -(days - 1)), to: today } : { from: undefined, to: undefined });

export function PeriodPicker({ value, onChange }: { value: number; onChange: (d: number) => void }) {
  return <Segmented label="Période" value={value} onChange={onChange} options={PERIODS.map((p) => ({ value: p.days, label: p.label }))} />;
}

/** Jour affiché par une page, dans l'URL (?jour=AAAA-MM-JJ) ; aujourd'hui par défaut, jamais dans le futur ni avant `min`. */
export function useDay(today: string | undefined, min?: string) {
  const [params, setParams] = useSearchParams();
  const asked = params.get('jour');
  const selected = today && asked && asked < today && (!min || asked >= min) ? asked : today;
  const goTo = (date: string) => setParams((p) => { const n = new URLSearchParams(p); if (date === today) n.delete('jour'); else n.set('jour', date); return n; }, { replace: true });
  return { today, selected, isToday: selected === today, goTo, min };
}

/** En-tête d'une page « du jour » : nom de la page, le jour avec ses chevrons, la période à droite. */
export function DayBar({ day, kicker, right, min = day.min }: { day: ReturnType<typeof useDay>; kicker?: ReactNode; right?: ReactNode; min?: string }) {
  const { selected, isToday, today, goTo } = day;
  return (
    <PageHeader kicker={kicker} right={right} title={
      <div className="-ml-2 flex min-w-0 items-center gap-1">
        <DayStep label="Jour précédent" disabled={!selected || (!!min && selected <= min)} onClick={() => selected && goTo(addDays(selected, -1))}><ChevronLeft size={20} /></DayStep>
        <h1 className="truncate text-2xl font-semibold capitalize text-text md:text-3xl">
          {selected ? <><span className="sm:hidden">{dayLabel(selected)}</span><span className="hidden sm:inline">{longDate(selected)}</span></> : '…'}
        </h1>
        <DayStep label="Jour suivant" disabled={!selected || isToday} onClick={() => selected && goTo(addDays(selected, 1))}><ChevronRight size={20} /></DayStep>
        {!isToday && <button type="button" className="label ml-2 whitespace-nowrap hover:text-hud" onClick={() => today && goTo(today)}>aujourd’hui</button>}
      </div>
    } />
  );
}

function DayStep({ label, disabled, onClick, children }: { label: string; disabled: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-label={label} title={label} disabled={disabled} onClick={onClick}
      className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-muted transition hover:bg-panel-2 hover:text-hud disabled:pointer-events-none disabled:opacity-25">
      {children}
    </button>
  );
}
