'use client';
import {useEffect,useState} from 'react';
import {ShieldCheck,X} from 'lucide-react';
import {CATS} from '@/lib/data';
export const money=n=>'Rs '+Number(n||0).toLocaleString();
export const wa=n=>'https://wa.me/'+String(n).replace(/\D/g,'');
export const toast=m=>window.dispatchEvent(new CustomEvent('toast',{detail:m}));
export function Toaster(){const[t,setT]=useState(null);
useEffect(()=>{const h=e=>{setT(e.detail);setTimeout(()=>setT(null),2500)};window.addEventListener('toast',h);return()=>window.removeEventListener('toast',h)},[]);
return t?<div role="status" className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-ink text-night rounded-full px-5 py-2.5 shadow-lg">{t}</div>:null}
export const Verified=()=><span title="Email verified, profile complete" className="inline-flex items-center gap-1 text-aqua text-xs font-semibold"><ShieldCheck size={15}/>Verified</span>;
export const MatchBadge=({n})=><span className={'shrink-0 rounded-full border px-3 py-1 text-sm font-bold '+(n>=40?'bg-aqua/10 text-aqua border-aqua/30':'bg-ink/5 text-mute border-line')}>{n}% match</span>;
export const StatusBadge=({s})=><span className={'rounded-full border px-3 py-1 text-sm font-semibold '+(s==='accepted'?'bg-aqua text-night border-aqua':s==='rejected'?'bg-ink/5 text-mute border-line':'bg-aqua/10 text-aqua border-aqua/30')}>{s==='pending'?'Pending':s==='accepted'?'Accepted':'Not selected'}</span>;
export const Empty=({title,text,children})=><div className="card text-center py-10"><h3 className="font-display text-xl">{title}</h3><p className="text-mute mt-1 mb-4">{text}</p>{children}</div>;
export const Skeleton=({n=3})=><div className="grid gap-4 md:grid-cols-2">{Array.from({length:n}).map((_,i)=><div key={i} className="card h-36 animate-pulse bg-ink/5"/>)}</div>;
export function Modal({onClose,title,children}){return <div className="fixed inset-0 z-40 bg-black/70 flex items-end md:items-center justify-center p-3" onClick={onClose}>
<div className="bg-card border border-line rounded-xl w-full max-w-lg max-h-[85vh] overflow-auto p-5" role="dialog" aria-label={title} onClick={e=>e.stopPropagation()}>
<div className="flex justify-between items-start mb-3"><h2 className="font-display text-2xl">{title}</h2><button onClick={onClose} aria-label="Close" className="p-1 text-mute hover:text-ink"><X/></button></div>{children}</div></div>}
export function SkillPicker({value,onChange}){const tog=s=>onChange(value.includes(s)?value.filter(x=>x!==s):[...value,s]);
return <div className="space-y-3">{Object.entries(CATS).map(([c,list])=><div key={c}><p className="text-sm font-semibold mb-1">{c}</p>
<div className="flex flex-wrap gap-2">{list.map(s=><button type="button" key={s} onClick={()=>tog(s)} aria-pressed={value.includes(s)}
className={value.includes(s)?'tag border-aqua/60':'chip hover:bg-ink/5'}>{s}</button>)}</div></div>)}</div>}
export const CommitmentCard=({p})=><div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-line rounded-xl overflow-hidden border border-line text-center">
{[['Time',p.hoursPerWeek+' hrs/week'],['Investment',money(p.investment)],['Equity',p.equity+'%'],['Location',p.location]].map(([k,v])=><div key={k} className="bg-card py-2.5"><p className="text-xs text-mute">{k}</p><p className="font-bold">{v}</p></div>)}</div>;
