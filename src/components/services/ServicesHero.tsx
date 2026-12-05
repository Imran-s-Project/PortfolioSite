import type { CSSProperties } from 'react';
import Link from 'next/link';
import type { Messages } from '@/i18n';
import { localizePath } from '@/i18n/locales';
import type { Locale } from '@/types';
import { TechStage } from './TechStage';

const enter = (i: number) => ({ '--i': i }) as CSSProperties;

export function ServicesHero({ locale, messages: m }: { locale: Locale; messages: Messages }) {
  const h = m.services.hero;
  return (
    <section className="svc-hero" data-scene="valley" aria-labelledby="svc-title">
      <div className="container svc-hero__grid">
        <div className="svc-hero__copy">
          <p className="svc-hero__eyebrow" data-enter style={enter(0)}>{h.eyebrow}</p>
          <h1 id="svc-title" className="svc-hero__title" data-enter style={enter(1)}>{h.title}</h1>
          <p className="svc-hero__lead" data-enter style={enter(2)}>{h.lead}</p>
          <div className="svc-hero__cta" data-enter style={enter(3)}>
            <Link className="btn btn--primary" href={`${localizePath(locale, '/')}#contact`}>{h.primary}</Link>
            <Link className="btn btn--ghost" href={localizePath(locale, '/projects')}>{h.secondary}</Link>
          </div>
        </div>
        <TechStage label={h.stageLabel} />
      </div>
    </section>
  );
}
