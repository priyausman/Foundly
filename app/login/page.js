'use client';
import {useEffect,useState} from 'react';import {useRouter} from 'next/navigation';
import {login,getCurrentUser} from '@/lib/api';import TeamPuzzle from '@/components/TeamPuzzle';import {toast} from '@/components/ui';
export default function Login(){const r=useRouter();const[busy,setBusy]=useState('');
// After Google or GitHub sends the user back here, a session exists: continue into the app.
useEffect(()=>{getCurrentUser().then(u=>{if(u)r.replace(u.whatsapp?'/':'/profile')}).catch(()=>{})},[]);
const go=async p=>{setBusy(p);try{await login(p)}catch(e){setBusy('');toast(e.message)}};
return <div className="relative isolate max-w-md mx-auto pt-8 md:pt-16">
<div aria-hidden className="glow absolute -top-16 left-1/2 -translate-x-1/2 w-[36rem] h-[20rem] -z-10 pointer-events-none"/>
<h1 className="font-display text-5xl">Foundly</h1>
<p className="text-xl mt-2 text-mute">Find the co-founder your startup is missing.</p>
<div className="card my-8"><p className="text-sm text-mute mb-3">A team with three of six skill areas covered. The pulsing pieces show who it still needs.</p>
<TeamPuzzle covered={['Technology','Marketing','Business']}/></div>
<div className="grid gap-3"><button className="btn" disabled={!!busy} onClick={()=>go('google')}>{busy==='google'?'Opening Google...':'Sign in with Google'}</button>
<button className="btn-ghost" disabled={!!busy} onClick={()=>go('github')}>{busy==='github'?'Opening GitHub...':'Sign in with GitHub'}</button></div>
<p className="text-xs text-mute mt-4">We use your sign-in only to create your Foundly account.</p></div>}
