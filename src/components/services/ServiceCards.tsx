import type { Messages } from '@/i18n';
import { ServiceIcon, type ServiceIconName } from './ServiceIcon';

/** One icon per service, in the same order as `services.offer.items` in the message files (a test keeps the two in step). */
export const SERVICE_ICONS: readonly ServiceIconName[] = ['globe', 'react', 'layers', 'layout', 'devices', 'gauge', 'cursor', 'terminal'];

export function ServiceCards({ messages: m }: { messages: Messages }) {
  const s = m.services.offer;
  return (
    <section className="section" id="services" aria-labelledby="svc-offer-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <h2 id="svc-offer-title" className="section__title">{s.title}</h2>
          <p className="section__intro">{s.intro}</p>
        </div>
        <ul className="svc-grid" role="list" data-reveal>
          {s.items.map((item, i) => (
            <li key={item.title} className="panel svc-card">
              <span className="svc-card__icon"><ServiceIcon name={SERVICE_ICONS[i] ?? 'code'} size={22} /></span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ul className="svc-points" role="list" aria-label={s.keyLabel}>
                {item.points.map((point) => (
                  <li key={point}>
                    <ServiceIcon name="check" size={16} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
