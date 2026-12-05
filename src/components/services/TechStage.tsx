import type { CSSProperties } from 'react';
import { LogoMark } from '@/components/brand/Logo';
import { TECH_IDS, TECH_NAMES, TechLogo, type TechId } from '@/components/shared/TechIcons';

/**
 * Where each logo sits on the orbit (degrees clockwise from the top) and how it drifts: distance in px and one full
 * back-and-forth in seconds. Different directions and durations keep the eight logos from ever moving in step.
 * The angles spread the colours around the ring; the list itself stays in the owner's order for screen readers.
 */
const MOTION: Record<TechId, { angle: number; dx: number; dy: number; t: number }> = {
  typescript: { angle: 0, dx: 6, dy: -9, t: 6.4 },
  python: { angle: 45, dx: -7, dy: 8, t: 7.6 },
  react: { angle: 90, dx: 8, dy: -6, t: 5.8 },
  javascript: { angle: 135, dx: 7, dy: 9, t: 8 },
  css: { angle: 180, dx: 6, dy: 8, t: 7.2 },
  nextjs: { angle: 225, dx: -6, dy: -8, t: 8.2 },
  html: { angle: 270, dx: -8, dy: -7, t: 5.9 },
  vite: { angle: 315, dx: -7, dy: 9, t: 6.9 }
};
/** Orbit radius as a percentage of the stage; the middle ring is drawn at the same radius, so the logos sit on it. */
const RADIUS = 38;
const at = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: +(RADIUS * Math.sin(a)).toFixed(2), y: +(-RADIUS * Math.cos(a)).toFixed(2) };
};

/**
 * The technology showcase of the Services hero. Wide screens: eight logos float on an orbit around the site's mark, two small
 * points travel along the rings. Narrow screens: the same eight logos become a tidy two-column grid that still drifts a little,
 * so nothing can overlap the text next to it. Motion is CSS only and stops with the site's motion switch and prefers-reduced-motion
 * (see services.css). The rings and points are decoration and hidden from assistive technology; each name is written out.
 */
export function TechStage({ label }: { label: string }) {
  return (
    <div className="svc-stage">
      <div className="svc-stage__deco" aria-hidden="true">
        <span className="svc-ring svc-ring--outer" />
        <span className="svc-ring svc-ring--mid" />
        <span className="svc-ring svc-ring--inner" />
        <span className="svc-orbiter svc-orbiter--a" />
        <span className="svc-orbiter svc-orbiter--b" />
        <span className="svc-core"><LogoMark size={60} /></span>
      </div>
      <ul className="svc-stage__list" role="list" aria-label={label}>
        {TECH_IDS.map((id, i) => {
          const mo = MOTION[id];
          const { x, y } = at(mo.angle);
          const style = { '--x': x, '--y': y, '--i': i, '--dx': `${mo.dx}px`, '--dy': `${mo.dy}px`, '--t': `${mo.t}s` } as CSSProperties;
          return (
            <li key={id} className="svc-chip" style={style}>
              <div className="svc-chip__body">
                <TechLogo id={id} size={40} className="svc-chip__logo" />
                <span className="svc-chip__name">{TECH_NAMES[id]}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
