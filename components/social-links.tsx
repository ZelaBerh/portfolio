import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { site } from '@/content/site';

function TelegramIcon(){
 return <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M21.7 3.7 2.8 11c-1.3.5-1.3 1.2-.2 1.5l4.9 1.5 1.9 5.9c.2.6.1.9.8.9.5 0 .8-.3 1-.5l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9L23.4 5c.3-1.3-.5-1.9-1.7-1.3ZM8.3 13.7l11.1-7c.6-.4 1.1-.2.7.2l-9.2 8.3-.4 3.6-2.2-5.1Z"/></svg>;
}

const channels = [
 {name:'Email', detail:site.email, href:'mailto:'+site.email, icon:<Mail size={20} aria-hidden="true"/>, key:'email'},
 {name:'LinkedIn', detail:'Professional profile', href:site.linkedin, icon:<Linkedin size={20} aria-hidden="true"/>, key:'linkedin'},
 {name:'Telegram', detail:site.telegramUsername, href:site.telegram, icon:<TelegramIcon/>, key:'telegram'},
 {name:'GitHub', detail:'@ZelaBerh', href:site.github, icon:<Github size={20} aria-hidden="true"/>, key:'github'}
];

export function SocialLinks({variant}:{variant:'compact'|'contact'}){
 const compact=variant==='compact';
 return <nav aria-label={compact?'Quick contact links':'Contact channels'} className={compact?'social-quick-links':'folio-contact-links social-contact-links'}>
  {channels.map(c=><a key={c.key} className={'social-link social-'+c.key} href={c.href} target={c.key==='email'?undefined:'_blank'} rel={c.key==='email'?undefined:'noopener noreferrer'} aria-label={compact?c.name:undefined} title={compact?c.name:undefined}>
   <span className="social-icon">{c.icon}</span>
   {compact?<span className="social-quick-name">{c.name}</span>:<><span className="social-contact-text"><strong>{c.name}</strong><small>{c.detail}</small></span><ArrowUpRight className="social-arrow" size={18} aria-hidden="true"/></>}
  </a>)}
 </nav>;
}
