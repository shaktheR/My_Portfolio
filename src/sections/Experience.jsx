import Section from '../components/Section';
import { formatRange } from '../lib/utils';

export default function Experience({ entries }) {
  return (
    <Section id="experience" title="Professional experience">
      <ul className="border-b border-ink/20">
        {entries.map((e) => (
          <li key={e.id} className="grid gap-2 border-t border-ink/20 py-7 md:grid-cols-12 md:gap-8">
            <p className="text-sm text-ink/70 md:col-span-3 md:pt-1.5">{formatRange(e.start_date, e.end_date, e.is_current)}</p>
            <div className="md:col-span-9">
              <h3 className="font-display text-2xl leading-snug md:text-3xl">{e.position}</h3>
              {e.company && <p className="mt-1 font-medium">{e.company}</p>}
              {e.description && <p className="mt-3 max-w-2xl whitespace-pre-line text-lg font-light leading-8 text-ink/75">{e.description}</p>}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
