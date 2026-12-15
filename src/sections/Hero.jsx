import { motion,useReducedMotion } from 'framer-motion';
import { ArrowDownRight,MapPin,Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AVAILABILITY } from '../data/sections';
const ease=[0.22,1,0.36,1];
export default function Hero({profile}) {
 const reduce=useReducedMotion(),name=(profile.full_name||'').trim(),[first,...rest]=name.split(/\s+/),status=AVAILABILITY[profile.availability_status];
 const rise=(delay)=>({initial:reduce?false:{y:'105%'},animate:{y:0},transition:{duration:.9,ease,delay}});
 const settle={initial:reduce?false:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{duration:.8,ease,delay:.35}};
 return <section className="relative isolate overflow-hidden"><div className="pointer-events-none absolute right-[8%] top-24 -z-10 h-64 w-64 rounded-full bg-fog/10 blur-3xl"/>
  <div className="mx-auto grid max-w-page items-center gap-x-8 gap-y-9 px-5 pb-16 pt-10 sm:px-8 md:grid-cols-12 md:px-10 md:pb-24 md:pt-16">
   <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60 md:col-span-8"><Sparkles size={14} className="shrink-0 text-clay"/> Game developer <span className="text-ink/30">/</span> SRG Studio</p>
   <h1 className="min-w-0 font-display text-[clamp(3.65rem,12vw,10rem)] leading-[0.88] tracking-[-0.055em] md:col-span-8 md:row-start-2"><span className="block overflow-hidden pb-[0.1em]"><motion.span className="block" {...rise(.05)}>{first}<span className="text-ink">.</span></motion.span></span>{rest.length>0&&<span className="block overflow-hidden pb-[0.1em] sm:pl-[12%] md:pl-[14%]"><motion.span className="block" {...rise(.2)}>{rest.join(' ')}</motion.span></span>}</h1>
   <motion.div className="relative mx-3 mt-1 w-[min(78%,21rem)] justify-self-center sm:mx-5 md:col-span-4 md:col-start-9 md:row-span-2 md:row-start-2 md:mt-16 md:w-full md:justify-self-stretch" {...settle}>
    <div className="absolute -bottom-3 -left-3 h-full w-full bg-ink sm:-bottom-4 sm:-left-4" aria-hidden="true"/><div className="relative aspect-[4/5] overflow-hidden border border-ink/10 bg-[#d5d5ce]"><img src={profile.photo_url} alt={`Portrait of ${name}`} className="h-full w-full object-cover object-[center_24%]" fetchPriority="high"/></div>
    <span className="absolute -right-3 -top-3 grid h-11 w-11 place-items-center rounded-full border border-paper bg-ink font-display text-xl text-paper shadow-md sm:-right-4 sm:-top-4">R</span><span className="absolute -bottom-4 -right-3 rounded-full bg-ink px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-paper shadow-lg sm:-right-5">Ideas, made playable</span>
   </motion.div>
   <div className="md:col-span-7 md:col-start-2 md:row-start-3">{profile.title&&<p className="flex items-center gap-3 text-lg font-semibold sm:text-xl"><span className="h-px w-9 shrink-0 bg-fog"/>{profile.title}</p>}{profile.intro&&<p className="mt-4 max-w-xl text-lg font-light leading-8 text-ink/75">{profile.intro}</p>}
    <div className="mt-6 flex flex-wrap gap-3"><Link to={{pathname:'/',hash:'#projects'}} className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper transition hover:bg-fog"><span>Explore my work</span><ArrowDownRight size={17}/></Link><Link to={{pathname:'/',hash:'#about'}} className="inline-flex items-center rounded-full border border-ink/20 px-5 py-3 text-sm font-medium transition hover:border-ink hover:bg-white/70">About me</Link></div>
    <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink/75">{profile.location&&<li className="flex items-center gap-2"><MapPin size={14} aria-hidden="true"/>{profile.location}</li>}{status&&<li className="flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${status.color}`} aria-hidden="true"/>{status.label}{profile.availability_note&&<span>, {profile.availability_note}</span>}</li>}</ul>
   </div>
  </div>
 </section>;
}
