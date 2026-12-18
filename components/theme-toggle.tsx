'use client';
import { useEffect,useState } from 'react';
import { Moon, Sun } from 'lucide-react';
export default function ThemeToggle(){
 const[dark,setDark]=useState(false);
 useEffect(()=>{const d=localStorage.getItem('theme')==='dark'||(!localStorage.getItem('theme')&&matchMedia('(prefers-color-scheme: dark)').matches);setDark(d);document.documentElement.classList.toggle('dark',d)},[]);
 function toggle(){const d=!dark;setDark(d);document.documentElement.classList.toggle('dark',d);localStorage.setItem('theme',d?'dark':'light')}
 return <button onClick={toggle} className="site-theme-toggle" type="button" title={dark?'Switch to light mode':'Switch to dark mode'} aria-label={dark?'Switch to light mode':'Switch to dark mode'}>{dark?<Sun size={19} aria-hidden="true"/>:<Moon size={19} aria-hidden="true"/>}</button>
}
