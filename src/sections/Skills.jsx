import Section from '../components/Section';
import { Braces, Layers3, Palette, Sparkles } from 'lucide-react';

const icons = [Palette, Braces, Layers3, Sparkles];
const accents = [
  'bg-moss text-ink',
  'bg-fog text-white',
  'bg-clay text-white',
  'bg-[#F4C9FF] text-ink',
  'bg-[#FFD875] text-ink',
  'bg-[#B7E9E2] text-ink',
];

export default function Skills({ skills }) {
  const groups = skills.reduce((acc, s) => {
    (acc[s.category] ||= []).push(s);
    return acc;
  }, {});

  return (
    <Section id="skills" title="My creative toolkit" wide tone="bg-ink text-paper">
      <div className="mb-12 flex flex-col justify-between gap-5 border-b border-white/15 pb-8 md:flex-row md:items-end">
        <p className="max-w-xl text-xl font-light leading-8 text-paper/70">Web and game development, studio application design, and the day-to-day work of keeping applications running smoothly.</p>
        <span className="flex items-center gap-2 text-sm font-medium text-moss"><Sparkles size={16} /> {skills.length} skills I bring to the table</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(groups).map(([category, list], i) => {
          const Icon = icons[i % icons.length];
          return (
            <article key={category} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition duration-300 hover:-translate-y-1 hover:border-moss/60 hover:bg-white/[0.075] md:p-8">
              <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-fog/10 blur-2xl transition group-hover:bg-fog/25" />
              <div className="relative flex items-center justify-between">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-moss"><Icon size={23} strokeWidth={1.7} /></div>
                <span className="font-display text-5xl text-white/10">0{i + 1}</span>
              </div>
              <h3 className="relative mt-8 font-display text-2xl">{category}</h3>
              <ul className="relative mt-5 flex flex-wrap gap-2.5">
                {list.map((skill, index) => (
                  <li key={skill.id || skill.name} className={`rounded-full px-4 py-2 text-sm font-medium transition duration-200 hover:scale-105 ${accents[(i * 2 + index) % accents.length]}`}>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
