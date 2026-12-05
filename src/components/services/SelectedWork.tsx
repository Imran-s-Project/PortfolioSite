import Link from 'next/link';
import { Icon } from '@/components/shared/Icon';
import { ProjectThumb } from '@/components/projects/ProjectThumb';
import type { Messages } from '@/i18n';
import { localizePath, pick } from '@/i18n/locales';
import type { Locale, Project } from '@/types';

function WorkCard({ project, index, locale, messages: m }: { project: Project; index: number; locale: Locale; messages: Messages }) {
  const name = pick(project.name, locale);
  const href = localizePath(locale, `/projects/${project.slug}`);
  return (
    <li className="pcard">
      <Link href={href} className="pcard__thumb" tabIndex={-1} aria-hidden="true">
        <ProjectThumb project={project} index={index} locale={locale} />
      </Link>
      <div className="pcard__body">
        <div className="pcard__meta"><span>{pick(project.category, locale)}</span></div>
        <h3><Link href={href}>{name}</Link></h3>
        <p>{pick(project.summary, locale)}</p>
        {/* Only what is recorded for the project: nothing is shown until technologies have been entered in Admin → Projects. */}
        {project.technologies.length > 0 && (
          <ul className="svc-tags" role="list" aria-label={m.projects.technologies}>
            {project.technologies.slice(0, 5).map((t) => <li key={t}>{t}</li>)}
          </ul>
        )}
        <div className="pcard__actions">
          <Link className="btn btn--sm" href={href}>{m.projects.caseStudy}</Link>
          <a className="btn btn--sm btn--ghost" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`${m.projects.liveSite}: ${name} ${m.a11y.external}`}>
            {m.projects.liveSite}
            <Icon name="external" />
          </a>
        </div>
      </div>
    </li>
  );
}

/**
 * A few of the owner's real projects (featured ones first — the same choice the home page makes), each linking to its own case
 * study. Nothing is invented: with no projects at all the section is just the heading and the link to the Projects page.
 */
export function SelectedWork({ locale, messages: m, projects, indexes }: { locale: Locale; messages: Messages; projects: Project[]; indexes: number[] }) {
  const w = m.services.work;
  return (
    <section className="section" id="work" aria-labelledby="svc-work-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <h2 id="svc-work-title" className="section__title">{w.title}</h2>
          <p className="section__intro">{w.intro}</p>
        </div>
        {projects.length > 0 && (
          <ul className="pgrid" role="list" data-reveal>
            {projects.map((p, i) => <WorkCard key={p.slug} project={p} index={indexes[i] ?? i} locale={locale} messages={m} />)}
          </ul>
        )}
        <p className="svc-work__all" data-reveal>
          <Link className="btn btn--primary" href={localizePath(locale, '/projects')}>{m.projects.viewAll}</Link>
        </p>
      </div>
    </section>
  );
}
