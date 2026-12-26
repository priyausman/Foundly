'use client';
import {useEffect,useState} from 'react';import {Sun,Moon} from 'lucide-react';
export default function ThemeToggle({className=''}){const[dark,setDark]=useState(false);
useEffect(()=>{setDark(document.documentElement.classList.contains('dark'))},[]);
const flip=()=>{const d=!dark;setDark(d);document.documentElement.classList.toggle('dark',d);try{localStorage.setItem('theme',d?'dark':'light')}catch(e){}};
const label=dark?'Switch to light theme':'Switch to dark theme';
return <button onClick={flip} aria-label={label} title={label} className={'rounded-full border border-line bg-card p-2 text-mute hover:text-ink '+className}>{dark?<Sun size={18}/>:<Moon size={18}/>}</button>}
