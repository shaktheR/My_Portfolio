import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Menu,X} from 'lucide-react';
import {useContent} from '../context/ContentContext';
import {NAV_ITEMS,visibleSections} from '../data/sections';
export default function SiteHeader(){
 const {content}=useContent(),[open,setOpen]=useState(false),has=visibleSections(content),items=NAV_ITEMS.filter(i=>has[i.needs]),name=content.profile.full_name||content.settings.site_title||'Portfolio',firstName=name.split(/\s+/)[0];
 return <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-xl"><div className="mx-auto flex h-16 max-w-page items-center justify-between gap-4 px-5 sm:px-8 md:px-10">
  <Link to="/" className="flex min-w-0 items-center gap-2.5 font-display text-lg leading-none" onClick={()=>setOpen(false)} aria-label={`${name} home`}><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-sm text-paper">R</span><span className="truncate">{firstName}</span></Link>
  <nav aria-label="Primary" className="hidden max-w-full flex-wrap gap-1 rounded-full border border-ink/10 bg-white/65 p-1 text-sm md:flex">{items.map(i=><Link key={i.id} to={{pathname:'/',hash:`#${i.id}`}} className="rounded-full px-3 py-2 transition hover:bg-ink hover:text-paper lg:px-4">{i.label}</Link>)}</nav>
  {items.length>0&&<button className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 md:hidden" onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open?'Close menu':'Open menu'}>{open?<X size={21}/>:<Menu size={21}/>}</button>}
 </div>{open&&<nav id="mobile-nav" aria-label="Primary mobile" className="border-t border-ink/10 bg-paper px-5 py-4 sm:px-8 md:hidden"><ul className="mx-auto max-w-page space-y-1">{items.map(i=><li key={i.id}><Link className="block rounded-lg px-3 py-3 text-base hover:bg-ink/5" to={{pathname:'/',hash:`#${i.id}`}} onClick={()=>setOpen(false)}>{i.label}</Link></li>)}</ul></nav>}</header>;
}
