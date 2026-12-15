import Section from '../components/Section';

export default function About({ about }) {
  const [lead, ...rest] = about.paragraphs || [];
  return (
    <Section id="about" title="About">
      {about.heading && <p className="font-display text-3xl leading-snug md:text-4xl">{about.heading}</p>}
      {lead && <p className={`text-xl font-light leading-9 sm:text-2xl ${about.heading ? 'mt-8' : ''}`}>{lead}</p>}
      {rest.length > 0 && (
        <div className="mt-6 max-w-4xl space-y-5 text-xl font-light leading-9 text-ink/75 [&>p]:mb-5">
          {rest.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      )}

      {about.interests?.length > 0 && (
        <div className="mt-12">
          <h3 className="font-medium">Interests</h3>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {about.interests.map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 bg-clay" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {about.career_goals && (
        <div className="relative mt-14 border border-ink/30 p-6 md:ml-14 md:p-8">
          <span className="absolute -left-2 -top-2 h-4 w-4 bg-moss" aria-hidden="true" />
          <h3 className="font-medium">Where I am heading</h3>
          <p className="mt-3 whitespace-pre-line leading-8 text-ink/85">{about.career_goals}</p>
        </div>
      )}
    </Section>
  );
}
