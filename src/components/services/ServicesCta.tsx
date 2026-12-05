import Link from 'next/link';
import { Icon } from '@/components/shared/Icon';
import type { Messages } from '@/i18n';
import { localizePath } from '@/i18n/locales';
import type { Locale } from '@/types';

/** The closing invitation. Every link is an existing one: the e-mail address and CV from the site settings, the home page's contact section, the Projects page. */
export function ServicesCta({ locale, messages: m, email, resumeUrl }: { locale: Locale; messages: Messages; email: string; resumeUrl: string }) {
  const c = m.services.cta;
  return (
    <section className="section" aria-labelledby="svc-cta-title">
      <div className="container">
        <div className="svc-cta" data-reveal>
          <h2 id="svc-cta-title">{c.title}</h2>
          <p>{c.text}</p>
          <div className="svc-cta__actions">
            <a className="btn btn--primary" href={`mailto:${email}`}>
              <Icon name="mail" />
              {c.email}
            </a>
            <Link className="btn btn--ghost" href={`${localizePath(locale, '/')}#contact`}>{c.contact}</Link>
            <Link className="btn btn--ghost" href={localizePath(locale, '/projects')}>{c.projects}</Link>
            <a className="btn btn--ghost" href={resumeUrl} download>
              <Icon name="download" />
              {m.footer.resume}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
