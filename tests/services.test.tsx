import { test, describe, beforeEach, afterEach, mock } from 'node:test';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import sitemap from '@/app/sitemap';
import { Faq } from '@/components/services/Faq';
import { SelectedWork } from '@/components/services/SelectedWork';
import { SERVICE_ICONS, ServiceCards } from '@/components/services/ServiceCards';
import { ServicesCta } from '@/components/services/ServicesCta';
import { ServicesHero } from '@/components/services/ServicesHero';
import { TechStack } from '@/components/services/TechStack';
import { WORKFLOW_ICONS, Workflow } from '@/components/services/Workflow';
import { WorkingTogether } from '@/components/services/WorkingTogether';
import { AboutSection } from '@/components/sections/AboutSection';
import { TECH_IDS, TECH_NAMES, TechLogo, techIdForLabel } from '@/components/shared/TechIcons';
import { LOCALES, SITE_URL } from '@/config/site';
import { SEED_PROJECTS } from '@/data/seed-projects';
import { COPY, DEFAULT_SETTINGS, FOOTER_DESC, SKILL_GROUPS } from '@/data/site-data';
import { getMessages } from '@/i18n';
import { localizePath } from '@/i18n/locales';
import { resetFailureLog } from '@/lib/firestore/rest';
import type { Project } from '@/types';
import { captureConsole, fakeFirestore, json, queryRows } from './helpers/firestore-fake';

const html = (el: React.ReactElement) => renderToStaticMarkup(el);
const count = (haystack: string, needle: RegExp) => (haystack.match(needle) ?? []).length;
const BANGLA = /[\u0980-\u09FF]/;

describe('services copy', () => {
  for (const locale of LOCALES) {
    test(`${locale}: every section is complete and matches its icons`, () => {
      const s = getMessages(locale).services;
      assert.equal(s.offer.items.length, 8);
      assert.equal(s.offer.items.length, SERVICE_ICONS.length);
      for (const item of s.offer.items) {
        assert.ok(item.title && item.text);
        assert.equal(item.points.length, 3);
      }
      assert.equal(s.workflow.steps.length, 5);
      assert.equal(s.workflow.steps.length, WORKFLOW_ICONS.length);
      assert.equal(s.together.steps.length, 4);
      assert.equal(s.faq.items.length, 6);
    });
  }

  test('Bangla is written in Bangla, not left in English', () => {
    const s = getMessages('bn').services;
    const texts = [
      s.hero.eyebrow, s.hero.title, s.hero.lead, s.hero.primary, s.hero.secondary, s.hero.stageLabel,
      s.offer.title, s.offer.intro, s.offer.keyLabel, ...s.offer.items.flatMap((i) => [i.title, i.text, ...i.points]),
      s.stack.title, s.stack.intro, ...Object.values(s.stack.groups), s.stack.supporting,
      s.workflow.title, s.workflow.intro, ...s.workflow.steps.flatMap((x) => [x.title, x.text]),
      s.work.title, s.work.intro, s.together.title, s.together.intro, ...s.together.steps.flatMap((x) => [x.title, x.text]),
      s.faq.title, s.faq.intro, ...s.faq.items.flatMap((x) => [x.q, x.a]),
      s.cta.title, s.cta.text, s.cta.email, s.cta.contact, s.cta.projects
    ];
    for (const t of texts) assert.match(t, BANGLA, t);
  });

  test('the page title and description are written per language and differ from the site default', () => {
    for (const locale of LOCALES) {
      const m = getMessages(locale);
      assert.ok(m.meta.services && m.meta.servicesDescription && m.nav.services);
      assert.notEqual(m.meta.servicesDescription, m.meta.description);
    }
  });
});

describe('technology logos', () => {
  test('the eight technologies, each with a logo and its brand name', () => {
    assert.deepEqual(TECH_IDS.map((id) => TECH_NAMES[id]), ['TypeScript', 'JavaScript', 'HTML', 'CSS', 'React', 'Next.js', 'Vite', 'Python']);
    for (const id of TECH_IDS) {
      const svg = html(<TechLogo id={id} />);
      assert.match(svg, /^<svg\b/);
      assert.ok(count(svg, /<(path|circle|ellipse)\b/g) >= 1, id);
      assert.ok(!/<(script|image|foreignObject)\b/i.test(svg), `${id}: only plain vector shapes`);
    }
  });
  test('a logo is hidden from screen readers unless it is given a title', () => {
    assert.match(html(<TechLogo id="react" />), /aria-hidden="true"/);
    const named = html(<TechLogo id="react" title="React" />);
    assert.match(named, /role="img"/);
    assert.match(named, /aria-label="React"/);
    assert.ok(!named.includes('aria-hidden'));
  });
  test('skill labels map to logos, supporting technologies do not', () => {
    assert.equal(techIdForLabel('Next.js'), 'nextjs');
    assert.equal(techIdForLabel(' typescript '), 'typescript');
    for (const other of ['Firebase & Firestore', 'PWA', 'Canvas API', 'JavaScript (ES2023)']) assert.equal(techIdForLabel(other), null, other);
  });
});

describe('services page sections', () => {
  for (const locale of LOCALES) {
    const m = getMessages(locale);
    const home = localizePath(locale, '/');

    test(`${locale}: hero has one h1, both calls to action and a named logo for each technology`, () => {
      const out = html(<ServicesHero locale={locale} messages={m} />);
      assert.equal(count(out, /<h1\b/g), 1);
      assert.ok(out.includes(m.services.hero.title));
      assert.ok(out.includes(`href="${home}#contact"`) && out.includes(m.services.hero.primary));
      assert.ok(out.includes(`href="${localizePath(locale, '/projects')}"`) && out.includes(m.services.hero.secondary));
      assert.ok(out.includes(`aria-label="${m.services.hero.stageLabel}"`));
      assert.equal(count(out, /class="svc-chip"/g), 8);
      for (const id of TECH_IDS) assert.ok(out.includes(`<span class="svc-chip__name">${TECH_NAMES[id]}</span>`), id);
      // the written name is what is announced, so the logo next to it is decorative; so are the rings and orbiting points
      assert.equal(count(out, /<svg class="svc-chip__logo"[^>]*aria-hidden="true"/g), 8);
      assert.match(out, /class="svc-stage__deco" aria-hidden="true"/);
    });

    test(`${locale}: eight service cards, each with an icon, a description and three deliverables`, () => {
      const out = html(<ServiceCards messages={m} />);
      assert.equal(count(out, /class="panel svc-card"/g), 8);
      assert.equal(count(out, /class="svc-card__icon"/g), 8);
      assert.equal(count(out, /<h3>/g), 8);
      for (const item of m.services.offer.items) assert.ok(out.includes(item.title.replace(/&/g, '&amp;')), item.title);
      assert.equal(count(out, /<ul class="svc-points"/g), 8);
    });

    test(`${locale}: the stack separates languages, fundamentals, frameworks and build tools — and shows no ratings`, () => {
      const out = html(<TechStack locale={locale} messages={m} />);
      const g = m.services.stack.groups;
      const row = (title: string) => out.split(`<h3>${title.replace(/&/g, '&amp;')}</h3>`)[1]?.split('</ul>')[0] ?? '';
      const names = (title: string) => [...row(title).matchAll(/<span>([^<]+)<\/span>/g)].map((x) => x[1]);
      assert.deepEqual(names(g.languages), ['TypeScript', 'JavaScript', 'Python']);
      assert.deepEqual(names(g.fundamentals), ['HTML', 'CSS']);
      assert.deepEqual(names(g.frameworks), ['React', 'Next.js']);
      assert.deepEqual(names(g.tools), ['Vite']);
      // supporting technologies come from the skills data and sit in groups of their own
      assert.ok(out.includes('Firebase &amp; Firestore') && out.includes('PWA'));
      assert.ok(!/\d\s?%|years?\b|expert|proficien|beginner|certif|level/i.test(out), 'no percentages, years, levels or certificates');
    });

    test(`${locale}: the workflow is an ordered list of five numbered stages with icons`, () => {
      const out = html(<Workflow messages={m} />);
      assert.match(out, /<ol class="panel svc-flow"/);
      assert.equal(count(out, /class="svc-flow__step"/g), 5);
      assert.equal(count(out, /class="svc-flow__marker"><svg/g), 5);
      for (const n of ['01', '02', '03', '04', '05']) assert.ok(out.includes(`aria-hidden="true">${n}</span>`), n);
      for (const step of m.services.workflow.steps) assert.ok(out.includes(step.title.replace(/&/g, '&amp;')), step.title);
    });

    test(`${locale}: working together has the four steps and links to the existing contact section`, () => {
      const out = html(<WorkingTogether locale={locale} messages={m} />);
      assert.equal(count(out, /class="svc-steps__n"/g), 4);
      assert.ok(out.includes(`href="${home}#contact"`));
      for (const step of m.services.together.steps) assert.ok(out.includes(step.title), step.title);
    });

    test(`${locale}: the closing invitation only uses links that already exist`, () => {
      const out = html(<ServicesCta locale={locale} messages={m} email={DEFAULT_SETTINGS.email} resumeUrl={DEFAULT_SETTINGS.resumeUrl} />);
      assert.ok(out.includes(`href="mailto:${DEFAULT_SETTINGS.email}"`));
      assert.ok(out.includes(`href="${home}#contact"`));
      assert.ok(out.includes(`href="${localizePath(locale, '/projects')}"`));
      assert.match(out, new RegExp(`href="${DEFAULT_SETTINGS.resumeUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" download`));
    });
  }

  test('the FAQ is a proper accordion: buttons in headings, aria-expanded closed by default, aria-controls pointing at real panels', () => {
    const items = getMessages('en').services.faq.items;
    const out = html(<Faq items={items} />);
    assert.equal(count(out, /<h3 class="svc-faq__q"><button\b/g), 6);
    assert.equal(count(out, /aria-expanded="false"/g), 6);
    for (const [, id] of out.matchAll(/aria-controls="([^"]+)"/g)) assert.ok(out.includes(`id="${id}"`), id);
    for (const it of items) assert.ok(out.includes(it.q) && out.includes(it.a.slice(0, 40).replace(/’/g, '’')), it.q);
  });

  test('every id on a page that shows the logos several times is unique (gradients included)', () => {
    const m = getMessages('en');
    const out = html(
      <>
        <ServicesHero locale="en" messages={m} />
        <TechStack locale="en" messages={m} />
        <AboutSection locale="en" messages={m} />
      </>
    );
    const ids = [...out.matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]);
    assert.ok(count(out, /<linearGradient/g) >= 3, 'the Vite logo is drawn in each place');
    assert.equal(new Set(ids).size, ids.length);
  });
});

describe('selected work', () => {
  const m = getMessages('en');
  test('shows real projects with their own routes and a link to every project', () => {
    const shown = SEED_PROJECTS.slice(0, 3);
    const out = html(<SelectedWork locale="en" messages={m} projects={shown} indexes={[0, 1, 2]} />);
    assert.equal(count(out, /<li class="pcard">/g), 3);
    for (const p of shown) {
      assert.ok(out.includes(`href="/en/projects/${p.slug}"`), p.slug);
      assert.ok(out.includes(p.name.en.replace(/&/g, '&amp;')), p.slug);
    }
    assert.ok(out.includes(`href="/en/projects"`) && out.includes(m.projects.viewAll));
    assert.ok(!out.includes('svc-tags'), 'no technologies are shown when none are recorded');
    // WCAG 2.5.3 (label in name): the spoken name of the external link starts with the words that are visible on it
    assert.equal(count(out, new RegExp(`aria-label="${m.projects.liveSite}: `, 'g')), 3);
  });
  test('shows technologies only when they are recorded for the project', () => {
    const withTech: Project = { ...(SEED_PROJECTS[0] as Project), technologies: ['TypeScript', 'React'] };
    const out = html(<SelectedWork locale="bn" messages={getMessages('bn')} projects={[withTech]} indexes={[0]} />);
    assert.match(out, /<ul class="svc-tags"[^>]*>.*<li>TypeScript<\/li><li>React<\/li>/);
  });
  test('with no projects it is just the heading and the link to the Projects page', () => {
    const out = html(<SelectedWork locale="en" messages={m} projects={[]} indexes={[]} />);
    assert.ok(!out.includes('pcard'));
    assert.ok(out.includes('href="/en/projects"'));
  });
});

describe('skills and profile content', () => {
  const label = (i: number) => COPY.about.skills[i];

  test('the skills list is the current stack, grouped by what each technology is', () => {
    const groups = Object.fromEntries(SKILL_GROUPS.map((g) => [g.name.en, g.items.map(label)]));
    assert.deepEqual(groups['Programming Languages'], ['TypeScript', 'JavaScript', 'Python']);
    assert.deepEqual(groups['Frontend Fundamentals'], ['HTML', 'CSS']);
    assert.deepEqual(groups['Frameworks & Libraries'], ['React', 'Next.js']);
    assert.deepEqual(groups['Development Tools'], ['Vite']);
    assert.ok(!groups['Programming Languages']?.some((s) => /firebase|pwa|indexeddb|canvas/i.test(s ?? '')), 'supporting technologies are not languages');
    assert.ok(!COPY.about.skills.some((s) => /ES2023|PWA register|Canvas API config|GitHub OAuth/i.test(s)), 'outdated entries are gone');
    for (const g of SKILL_GROUPS) assert.ok(g.name.bn && g.name.en);
  });

  test('every skill sits in exactly one group (indexes are valid and none is missing or repeated)', () => {
    const used = SKILL_GROUPS.flatMap((g) => g.items).sort((a, b) => a - b);
    assert.deepEqual(used, COPY.about.skills.map((_, i) => i));
  });

  test('the About section shows the logos of the eight technologies and nothing else', () => {
    const out = html(<AboutSection locale="en" messages={getMessages('en')} />);
    assert.equal(count(out, /class="skills__tech"/g), 8);
    assert.equal(count(out, /<li>/g), COPY.about.skills.length - 8);
  });

  test('no personal profile text still presents the owner as a vanilla-JavaScript-only developer', () => {
    const profile = JSON.stringify([COPY.hero.tagline, COPY.about.paragraphs, FOOTER_DESC, DEFAULT_SETTINGS.seo.description, getMessages('en').meta.description, getMessages('bn').meta.description]);
    assert.doesNotMatch(profile, /vanilla|ভ্যানিলা|no frameworks/i);
    for (const loc of LOCALES) {
      assert.match(COPY.hero.tagline[loc], loc === 'en' ? /TypeScript, React and Next\.js/ : /টাইপস্ক্রিপ্ট, রিঅ্যাক্ট ও নেক্সট\.জেএস/);
      assert.match(DEFAULT_SETTINGS.seo.description[loc], loc === 'en' ? /TypeScript/ : /টাইপস্ক্রিপ্ট/);
    }
    // the About text covers every technology the owner listed
    const about = COPY.about.paragraphs.map((p) => p.en).join(' ');
    for (const term of ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML', 'CSS', 'Vite', 'Python']) assert.ok(about.includes(term), term);
    assert.equal(getMessages('en').meta.description, DEFAULT_SETTINGS.seo.description.en);
  });
});

describe('sitemap', () => {
  beforeEach(() => resetFailureLog());
  afterEach(() => mock.restoreAll());

  test('lists the Services page in both languages, with language alternates', async () => {
    captureConsole('error');
    captureConsole('warn');
    fakeFirestore(() => json(200, queryRows()));
    const entries = await sitemap();
    for (const locale of LOCALES) {
      const url = `${SITE_URL}${localizePath(locale, '/services')}`;
      const entry = entries.find((e) => e.url === url);
      assert.ok(entry, url);
      assert.deepEqual(Object.keys(entry.alternates?.languages ?? {}).sort(), [...LOCALES].sort());
    }
  });
});
