// Mise en forme (français) : dates, heures, durées, parts.
const d = (date: string) => new Date(date + 'T12:00:00Z');

/** « dim. 13 déc. » */
export const dayLabel = (date: string, opts: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' }) =>
  d(date).toLocaleDateString('fr-FR', { ...opts, timeZone: 'UTC' });
/** « 13 déc. » */
export const shortDate = (date: string) => d(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
/** « dimanche 13 décembre » */
export const longDate = (date: string) => d(date).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });

/** Durée lisible : « 42 min », « 3 h 05 ». */
export function dur(ms: number | null | undefined): string {
  if (ms === null || ms === undefined || !Number.isFinite(ms)) return '—';
  const m = Math.round(ms / 60_000);
  if (m < 60) return `${m} min`;
  return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
}

/** Heure locale d'un instant (« 23:47 »), dans le fuseau du navigateur. */
export const clock = (ms: number | null | undefined) =>
  ms === null || ms === undefined ? '—' : new Date(ms).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });

/** Nombre à la française (« 1 234,5 »), « — » si absent. */
export const fmt = (v: number | null | undefined, digits = 0) =>
  v === null || v === undefined || !Number.isFinite(v) ? '—' : v.toLocaleString('fr-FR', { maximumFractionDigits: digits, minimumFractionDigits: digits });

/** Part entière en pourcentage. */
export const pct = (part: number, whole: number) => (whole > 0 ? Math.round((part / whole) * 100) : 0);

/** « à l'instant », « il y a 5 min », « il y a 3 h », « il y a 2 j ». */
export function ago(ms: number): string {
  const s = Math.round((Date.now() - ms) / 1000);
  if (s < 60) return 'à l’instant';
  if (s < 3600) return `il y a ${Math.round(s / 60)} min`;
  if (s < 86400) return `il y a ${Math.round(s / 3600)} h`;
  return `il y a ${Math.round(s / 86400)} j`;
}

/** Concatène des classes en ignorant les valeurs fausses. */
export const cx = (...xs: (string | false | null | undefined)[]) => xs.filter(Boolean).join(' ');

/** Date AAAA-MM-JJ décalée de n jours. */
export function addDays(date: string, n: number): string {
  const t = new Date(date + 'T12:00:00Z');
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
}
