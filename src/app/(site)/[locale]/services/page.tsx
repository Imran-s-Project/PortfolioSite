import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import '@/styles/services.css';
import { JsonLd } from '@/components/shared/JsonLd';
import { FaqSection } from '@/components/services/FaqSection';
import { SelectedWork } from '@/components/services/SelectedWork';
import { ServiceCards } from '@/components/services/ServiceCards';
import { ServicesCta } from '@/components/services/ServicesCta';
import { ServicesHero } from '@/components/services/ServicesHero';
import { TechStack } from '@/components/services/TechStack';
import { WorkingTogether } from '@/components/services/WorkingTogether';
import { Workflow } from '@/components/services/Workflow';
import { getMessages } from '@/i18n';
import { isLocale, localizePath } from '@/i18n/locales';
import { getProjects, getSettings } from '@/lib/firestore/public';
import { breadcrumbLd } from '@/lib/seo/jsonld';
import { pageMetadata } from '@/lib/seo/metadata';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = getMessages(locale);
  return pageMetadata({ locale, path: '/services', title: m.meta.services, description: m.meta.servicesDescription });
}

/** FAQPage structured data built from the same questions the page shows. */
const faqLd = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((it) => ({ '@type': 'Question', name: it.q, acceptedAnswer: { '@type': 'Answer', text: it.a } }))
});

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const m = getMessages(locale);
  const [settings, projects] = await Promise.all([getSettings(), getProjects()]);
  // Real projects only, featured first — the same choice the home page makes; each keeps its position in the full list so its thumbnail matches.
  const featured = projects.filter((p) => p.featured);
  const shown = (featured.length ? featured : projects).slice(0, 3);

  return (
    <div className="page svc">
      <JsonLd data={breadcrumbLd([{ name: m.nav.home, path: localizePath(locale, '/') }, { name: m.nav.services, path: localizePath(locale, '/services') }])} />
      <JsonLd data={faqLd(m.services.faq.items)} />
      <ServicesHero locale={locale} messages={m} />
      <ServiceCards messages={m} />
      <TechStack locale={locale} messages={m} />
      <Workflow messages={m} />
      <SelectedWork locale={locale} messages={m} projects={shown} indexes={shown.map((p) => projects.indexOf(p))} />
      <WorkingTogether locale={locale} messages={m} />
      <FaqSection messages={m} />
      <ServicesCta locale={locale} messages={m} email={settings.email} resumeUrl={settings.resumeUrl} />
    </div>
  );
}
