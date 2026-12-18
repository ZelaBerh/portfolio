'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import ThemeToggle from './theme-toggle';
import { site } from '@/content/site';

export default function Header(){
 const path=usePathname();
 const [open,setOpen]=useState(false);
 const [section,setSection]=useState('');
 useEffect(()=>{
  const sync=()=>setSection(window.location.hash);
  sync();
  window.addEventListener('hashchange',sync);
  return()=>window.removeEventListener('hashchange',sync);
 },[path]);
 useEffect(()=>{
  if(!open)return;
  const onKey=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false);};
  window.addEventListener('keydown',onKey);
  return()=>window.removeEventListener('keydown',onKey);
 },[open]);
 const nav=site.navigation.filter(n=>n.label!=='Contact');
 function active(href:string){return href==='/cv'?path==='/cv':path==='/'&&section===href.slice(1);}
 function navigate(href:string){setSection(href.startsWith('/#')?href.slice(1):'');setOpen(false);}
 return <header className="site-header">
  <div className="site-nav-shell">
   <Link className="site-brand" href="/" onClick={()=>navigate('/')} aria-label="Zelalem B. Bogale, home">
    <span className="site-mark">ZB<span>.</span></span>
    <span className="site-brand-name">Zelalem Bogale<small>DATA &amp; ML ENGINEER</small></span>
   </Link>
   <nav className="site-nav-links" aria-label="Main navigation">
    {nav.map(n=><Link key={n.href} href={n.href} onClick={()=>navigate(n.href)} aria-current={active(n.href)?(n.href==='/cv'?'page':'location'):undefined}>{n.label}</Link>)}
   </nav>
   <div className="site-nav-actions">
    <ThemeToggle/>
    <Link className="site-contact-button" href="/#contact" onClick={()=>navigate('/#contact')}>Get in touch <ArrowUpRight size={15} aria-hidden="true"/></Link>
    <button type="button" className="site-menu-toggle" onClick={()=>setOpen(v=>!v)} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation">{open?<X size={21}/>:<Menu size={21}/>}</button>
   </div>
  </div>
  {open&&<nav id="mobile-navigation" className="site-mobile-nav" aria-label="Mobile navigation">{site.navigation.map(n=><Link key={n.href} href={n.href} onClick={()=>navigate(n.href)} aria-current={active(n.href)?(n.href==='/cv'?'page':'location'):undefined}>{n.label}<ArrowUpRight size={15} aria-hidden="true"/></Link>)}</nav>}
 </header>
}
