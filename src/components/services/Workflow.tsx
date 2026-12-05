import type { Messages } from '@/i18n';
import { ServiceIcon, type ServiceIconName } from './ServiceIcon';

/** One icon per stage, in the order of `services.workflow.steps` (a test keeps the two in step). */
export const WORKFLOW_ICONS: readonly ServiceIconName[] = ['search', 'list', 'code', 'shield', 'package'];

/**
 * A real sequence, so it is numbered: a vertical timeline on phones, five connected columns on wide screens.
 * The numbers are decoration (the ordered list already carries the order for assistive technology).
 */
export function Workflow({ messages: m }: { messages: Messages }) {
  const w = m.services.workflow;
  return (
    <section className="section" id="workflow" data-scene="river" aria-labelledby="svc-workflow-title">
      <div className="container">
        <div className="section__head" data-reveal>
          <h2 id="svc-workflow-title" className="section__title">{w.title}</h2>
          <p className="section__intro">{w.intro}</p>
        </div>
        <ol className="panel svc-flow" role="list" data-reveal>
          {w.steps.map((step, i) => (
            <li key={step.title} className="svc-flow__step">
              <span className="svc-flow__marker"><ServiceIcon name={WORKFLOW_ICONS[i] ?? 'code'} size={22} /></span>
              <div className="svc-flow__body">
                <span className="svc-flow__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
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
