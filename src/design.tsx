// Thème de design : Vibe Design ou un thème historique propre à l'app (ex. « legacy ») ; le défaut est l'option defaultDesign du plugin.
// Indépendant du mode clair / sombre ; le choix reste sur l'appareil.
import { useSyncExternalStore } from 'react';
import { storeKey } from './config';
import { Segmented } from './ui';

export type Design = 'vibe' | (string & {});
const listeners = new Set<() => void>();
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };

const fallback = (): Design => document.documentElement.dataset.designDefault || 'vibe';
export const getDesign = (): Design => document.documentElement.dataset.design || fallback();

export function setDesign(d: Design) {
  if (d === fallback()) localStorage.removeItem(storeKey('design')); else localStorage.setItem(storeKey('design'), d);
  document.documentElement.dataset.design = d;
  listeners.forEach((l) => l());
}

/** Thème de design en cours, et de quoi le changer. */
export function useDesign() {
  const design = useSyncExternalStore(subscribe, getDesign);
  return { design, setDesign };
}

/** Choix du thème de design : « Thème Vibe Design » ou le thème historique de l'app. */
export function DesignPicker({ legacy = { value: 'legacy', label: 'Thème Legacy' } }: { legacy?: { value: string; label: string } }) {
  const { design, setDesign } = useDesign();
  return (
    <Segmented label="Thème de design" size="md" value={design} onChange={setDesign}
      options={[{ value: 'vibe', label: 'Thème Vibe Design' }, { value: legacy.value, label: legacy.label }]} />
  );
}
