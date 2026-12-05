import { TechLogo, TECH_NAMES, techIdForLabel, type TechId } from '@/components/shared/TechIcons';
import { COPY, SKILL_GROUPS } from '@/data/site-data';
import type { Messages } from '@/i18n';
import type { Locale } from '@/types';

/** The eight technologies, sorted by what they are — a framework is not a language, and HTML/CSS are not frameworks. */
const CORE: { key: keyof Messages['services']['stack']['groups']; ids: TechId[] }[] = [
  { key: 'languages', ids: ['typescript', 'javascript', 'python'] },
  { key: 'fundamentals', ids: ['html', 'css'] },
  { key: 'frameworks', ids: ['react', 'nextjs'] },
  { key: 'tools', ids: ['vite'] }
];

export function TechStack({ locale, messages: m }: { locale: Locale; messages: Messages }) {
  const s = m.services.stack;
  // The supporting technologies (Firebase, PWA, browser APIs …) come from the same skills data as the About section: any group
  // without one of the eight logos. No percentages, years or levels are shown anywhere.
  const supporting = SKILL_GROUPS.filter((g) => !g.items.some((i) => techIdForLabel(COPY.about.skills[i] ?? '')));
  return (
    <section className="section" id="stack" data-scene="forest" aria-labelledby="svc-stack-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <h2 id="svc-stack-title" className="section__title">{s.title}</h2>
          <p className="section__intro">{s.intro}</p>
        </div>
        <div className="panel svc-stack" data-reveal>
          {CORE.map((g) => (
            <div key={g.key} className="svc-stack__row">
              <h3>{s.groups[g.key]}</h3>
              <ul className="svc-badges" role="list">
                {g.ids.map((id) => (
                  <li key={id} className="svc-badge">
                    <TechLogo id={id} size={24} />
                    <span>{TECH_NAMES[id]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {supporting.length > 0 && (
            <>
              <h3 className="svc-stack__more">{s.supporting}</h3>
              {supporting.map((g) => (
                <div key={g.name.en} className="svc-stack__row">
                  <h4>{g.name[locale]}</h4>
                  <ul className="svc-chips" role="list">
                    {g.items.map((i) => <li key={i}>{COPY.about.skills[i]}</li>)}
                  </ul>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
