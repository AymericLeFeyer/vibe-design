// Outils communs aux graphiques : largeur suivie, infobulle unique.
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

/** Largeur disponible du conteneur (suivie au redimensionnement). */
export function useWidth<T extends HTMLElement>(): [React.RefObject<T | null>, number] {
  const ref = useRef<T>(null);
  const [w, setW] = useState(0);
  useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([e]) => { if (e) setW(Math.floor(e.contentRect.width)); });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);
  return [ref, w];
}

/** L'infobulle de tous les graphiques, posée au-dessus du point (x, y) et gardée dans la largeur du graphique. */
export function TipBox({ x, y, width, children }: { x: number; y: number; width: number; children: ReactNode }) {
  const left = Math.min(Math.max(x, 70), Math.max(70, width - 70));
  return (
    <div className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+10px)] whitespace-nowrap rounded-md border border-hud/40 bg-overlay/95 px-2.5 py-1.5 text-xs shadow-lg shadow-black/30 backdrop-blur"
      style={{ left, top: y }}>{children}</div>
  );
}

/**
 * Infobulle qui suit le pointeur dans un conteneur :
 *   const t = useTip();  <div ref={t.box} className="relative" onPointerLeave={t.hide}> … onPointerMove={(e) => t.show(e, contenu)} … {t.node}</div>
 */
export function useTip() {
  const box = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ x: number; y: number; body: ReactNode } | null>(null);
  const show = (e: React.PointerEvent | React.MouseEvent, body: ReactNode) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setTip({ x: e.clientX - r.left, y: e.clientY - r.top, body });
  };
  const node = tip && <TipBox x={tip.x} y={tip.y} width={box.current?.clientWidth ?? 0}>{tip.body}</TipBox>;
  return { box, show, hide: () => setTip(null), node };
}
