import type { ReactNode, SVGProps } from 'react';

/**
 * The few line icons the Services page needs that the shared set (components/shared/Icon.tsx) does not have.
 * Same drawing rules as that set: 24 × 24 grid, 1.8 stroke, round caps, the colour of the surrounding text.
 */
const P: Record<string, ReactNode> = {
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></>,
  react: <><circle cx="12" cy="12" r="1.6" /><ellipse cx="12" cy="12" rx="9.6" ry="3.9" /><ellipse cx="12" cy="12" rx="9.6" ry="3.9" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.6" ry="3.9" transform="rotate(120 12 12)" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12.5 9 5 9-5M3 17l9 5 9-5" /></>,
  layout: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></>,
  devices: <><rect x="2.5" y="4.5" width="14" height="10" rx="1.6" /><path d="M6.5 19h6M9.5 14.5V19" /><rect x="18" y="9" width="3.5" height="9" rx="1" /></>,
  gauge: <><path d="M4.2 17.5a8.5 8.5 0 1 1 15.6 0" /><path d="m12 14 3.6-4.2" /><circle cx="12" cy="14" r="1" /></>,
  cursor: <><path d="m4.5 3.5 5.6 15.7 2.4-6.6 6.6-2.4L4.5 3.5Z" /><path d="m13.4 13.4 5.1 5.1" /></>,
  terminal: <><rect x="3" y="4.5" width="18" height="15" rx="2" /><path d="m7 10 3 2.5L7 15M12.5 15H17" /></>,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>,
  list: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="m3.8 6 1.2 1.2L7 5M3.8 12l1.2 1.2L7 11M3.8 18l1.2 1.2L7 17" /></>,
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" />,
  shield: <><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  package: <><path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" /><path d="m4 7 8 4 8-4M12 11v10" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />
};
export type ServiceIconName = keyof typeof P;

export function ServiceIcon({ name, size = '1.2em', ...rest }: { name: ServiceIconName; size?: string | number } & Omit<SVGProps<SVGSVGElement>, 'name'>) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
      {P[name]}
    </svg>
  );
}
