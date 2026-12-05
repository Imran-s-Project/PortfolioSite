'use client';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Icon } from '@/components/shared/Icon';

export interface FaqItem { q: string; a: string }

/**
 * WAI-ARIA accordion: every question is a real button inside a heading, `aria-expanded` and `aria-controls` tell assistive
 * technology what it opens, Enter and Space toggle it, and the arrow keys, Home and End move between the questions.
 * Several answers can be open at once. Opening and closing is a CSS height transition (services.css) that the system's
 * reduced-motion setting switches off. Without JavaScript every answer is simply shown.
 */
export function Faq({ items }: { items: FaqItem[] }) {
  const uid = useId();
  const [open, setOpen] = useState<ReadonlySet<number>>(() => new Set());
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const toggle = (i: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(i)) next.add(i);
      return next;
    });

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const n = items.length;
    const target = e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowUp' ? (i + n - 1) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (target < 0) return;
    e.preventDefault();
    buttons.current[target]?.focus();
  };

  return (
    <div className="svc-faq">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const buttonId = `${uid}-q${i}`;
        const panelId = `${uid}-a${i}`;
        return (
          <div key={item.q} className="svc-faq__item" data-open={isOpen}>
            <h3 className="svc-faq__q">
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                id={buttonId}
                type="button"
                className="svc-faq__btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
                onKeyDown={(e) => onKeyDown(e, i)}
              >
                <span>{item.q}</span>
                <Icon name="chevron" />
              </button>
            </h3>
            <div id={panelId} className="svc-faq__panel">
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
