import { Link } from 'react-router-dom';
import Section from '../components/Section';
import { ArrowUpRight, Gamepad2, Boxes } from 'lucide-react';
const projects = [
 { slug: 'gameplay-prototyping', title: 'Gameplay Prototyping', category: 'Gameplay', number: '01', Icon: Gamepad2, theme: 'project-art--play', note: 'IDEA → INTERACTION → PLAYTEST' },
 { slug: '3d-world-building', title: '3D World Building', category: '3D & level design', number: '02', Icon: Boxes, theme: 'project-art--world', note: 'FORM → SPACE → EXPLORATION' }
];
export default function Projects() {
 return <Section id="projects" title="Selected work" wide>
  <p className="mb-9 w-full max-w-none text-xl font-light leading-9 text-ink/70">Thanks for taking a look around. These are two areas I’m exploring at SRG Studio, with each project showing a different part of my work. I’ll continue adding context, details, and images as each project is ready to share.</p>
  <ul className="grid items-start gap-6 md:grid-cols-2 md:gap-8">
   {projects.map(({ slug,title,category,number,Icon,theme,note },index)=><li key={slug} className={index===1?'md:mt-16':''}>
    <Link to={`/projects/${slug}`} className="project-card group block min-w-0">
     <div className={`project-art ${theme}`}>
      <div className="project-art__top"><span>SRG STUDIO</span><span>{number} / 02</span></div>
      <div className="project-art__graphic" aria-hidden="true"><span className="project-orbit project-orbit--one"/><span className="project-orbit project-orbit--two"/><span className="project-core"><Icon size={37} strokeWidth={1.2}/></span><span className="project-art__cross project-art__cross--one">+</span><span className="project-art__cross project-art__cross--two">+</span></div>
      <span className="project-art__note">{note}</span><span className="project-art__status"><i/> IN PROGRESS</span>
     </div>
     <div className="mt-5 flex items-start justify-between gap-4"><div className="min-w-0"><span className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/55">{category}</span><h3 className="mt-2 font-sans text-2xl font-medium leading-tight tracking-tight md:text-3xl">{title}</h3></div><span className="mt-5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/20 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-ink group-hover:text-paper"><ArrowUpRight size={19}/></span></div>
    </Link></li>)}
  </ul>
 </Section>;
}
