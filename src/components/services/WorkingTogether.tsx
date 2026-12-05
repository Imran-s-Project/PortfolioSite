import Link from 'next/link';
import { Icon } from '@/components/shared/Icon';
import type { Messages } from '@/i18n';
import { localizePath } from '@/i18n/locales';
import type { Locale } from '@/types';

export function WorkingTogether({ locale, messages: m }: { locale: Locale; messages: Messages }) {
  const t = m.services.together;
  return (
    <section className="section" id="process" aria-labelledby="svc-together-title">
      <div className="container svc-together">
        <div className="svc-together__intro" data-reveal>
          <h2 id="svc-together-title" className="section__title">{t.title}</h2>
          <p className="section__intro">{t.intro}</p>
          <p>
            <Link className="btn btn--primary" href={`${localizePath(locale, '/')}#contact`}>
              <Icon name="mail" />
              {m.footer.ctaButton}
            </Link>
          </p>
        </div>
        <ol className="svc-steps" role="list" data-reveal>
          {t.steps.map((step) => (
            <li key={step.title}>
              <span className="svc-steps__n" aria-hidden="true" />
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
