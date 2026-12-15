import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';
import { visibleSections } from '../../data/sections';
import PageTransition from '../../components/PageTransition';
import Hero from '../../sections/Hero';
import About from '../../sections/About';
import Skills from '../../sections/Skills';
import Projects from '../../sections/Projects';
import Experience from '../../sections/Experience';
export default function Home() {
 const { content: c } = useContent();
 const { hash } = useLocation();
 const has = visibleSections(c);
 useEffect(() => {
  if (!hash) return undefined;
  const id = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
  return () => cancelAnimationFrame(id);
 }, [hash]);
 return <PageTransition>
  <Hero profile={c.profile} />
  {has.about && <About about={c.about} />}
  {has.skills && <Skills skills={c.skills} />}
  {has.projects && <Projects projects={c.projects} />}
  {has.experience && <Experience entries={c.experiences.filter((e) => e.kind === 'professional')} />}
 </PageTransition>;
}
