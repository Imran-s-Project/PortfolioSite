import type { Messages } from '@/i18n';
import { Faq } from './Faq';

export function FaqSection({ messages: m }: { messages: Messages }) {
  const f = m.services.faq;
  return (
    <section className="section" id="faq" data-scene="lake" aria-labelledby="svc-faq-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <h2 id="svc-faq-title" className="section__title">{f.title}</h2>
          <p className="section__intro">{f.intro}</p>
        </div>
        <div data-reveal>
          <Faq items={f.items} />
        </div>
      </div>
    </section>
  );
}
