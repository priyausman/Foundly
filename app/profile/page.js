'use client';
import {useEffect,useState} from 'react';import {useRouter} from 'next/navigation';
import {useUser} from '@/lib/hooks';import {saveProfile,logout} from '@/lib/api';
import {SkillPicker,Verified,toast} from '@/components/ui';
export default function Profile(){const r=useRouter();const{user,setUser}=useUser();const[f,setF]=useState(null);const[busy,setBusy]=useState(false);const[errs,setErrs]=useState({});
useEffect(()=>{if(user)setF(user)},[user]);if(!f)return null;
const set=(k,v)=>{setF({...f,[k]:v});if(errs[k])setErrs({...errs,[k]:undefined})};
const Err=({k})=>errs[k]?<p role="alert" className="text-red-600 dark:text-red-400 text-sm mt-1">{errs[k]}</p>:null;
const Req=()=><span className="text-red-600 dark:text-red-400" aria-hidden> *</span>;
const save=async e=>{e.preventDefault();const er={};
if(!f.name.trim())er.name='Enter your full name.';
if(!f.bio.trim())er.bio='Write a short bio so founders know you.';
if(!f.skills.length)er.skills='Pick at least one skill.';
if(f.whatsapp.replace(/\D/g,'').length<10)er.whatsapp='Add your WhatsApp number with country code, like +923001234567.';
const keys=['name','bio','skills','whatsapp'].filter(k=>er[k]);
if(keys.length){setErrs(er);const el=document.getElementById('f-'+keys[0]);el?.scrollIntoView({behavior:'smooth',block:'center'});if(keys[0]!=='skills')el?.focus();
return toast(keys.length===1?'One field needs your attention.':keys.length+' fields need your attention.')}
setBusy(true);const u=await saveProfile({...f,weeklyHours:+f.weeklyHours,investmentCapacity:+f.investmentCapacity});setUser(u);toast(u.isVerified?'Profile saved. You are verified.':'Profile saved');r.push('/')};
return <form onSubmit={save} noValidate className="max-w-2xl mx-auto space-y-5">
<div><h1 className="font-display text-3xl">Your profile</h1><p className="text-mute">Founders see this when you send a request. Fields marked <span className="text-red-600 dark:text-red-400">*</span> are required. {f.isVerified&&<Verified/>}</p></div>
<div className="card space-y-4">
<div><label className="label" htmlFor="f-name">Full name<Req/></label><input id="f-name" aria-invalid={!!errs.name} className={'input '+(errs.name?'err':'')} value={f.name} onChange={e=>set('name',e.target.value)}/><Err k="name"/></div>
<div><label className="label" htmlFor="f-bio">Short bio<Req/></label><textarea id="f-bio" rows={3} aria-invalid={!!errs.bio} className={'input '+(errs.bio?'err':'')} value={f.bio} onChange={e=>set('bio',e.target.value)} placeholder="What have you built or worked on?"/><Err k="bio"/></div>
<div><label className="label" htmlFor="e">Experience</label><select id="e" className="input" value={f.experience} onChange={e=>set('experience',e.target.value)}><option>Student</option><option>Beginner</option><option>Experienced</option></select></div></div>
<div id="f-skills" className={'card '+(errs.skills?'!border-red-500':'')}><p className="label">Your skills<Req/></p><SkillPicker value={f.skills} onChange={v=>set('skills',v)}/><Err k="skills"/></div>
<div className="card grid sm:grid-cols-2 gap-4">
<div><label className="label" htmlFor="h">Hours per week you can give</label><input id="h" type="number" min="0" className="input" value={f.weeklyHours} onChange={e=>set('weeklyHours',e.target.value)}/></div>
<div><label className="label" htmlFor="i">Investment you can put in (Rs)</label><input id="i" type="number" min="0" className="input" value={f.investmentCapacity} onChange={e=>set('investmentCapacity',e.target.value)}/></div>
<div><label className="label" htmlFor="l">LinkedIn link (optional)</label><input id="l" className="input" value={f.linkedinUrl} onChange={e=>set('linkedinUrl',e.target.value)}/></div>
<div><label className="label" htmlFor="g">GitHub link (optional)</label><input id="g" className="input" value={f.githubUrl} onChange={e=>set('githubUrl',e.target.value)}/></div>
<div className="sm:col-span-2"><label className="label" htmlFor="f-whatsapp">WhatsApp number<Req/></label><input id="f-whatsapp" aria-invalid={!!errs.whatsapp} className={'input '+(errs.whatsapp?'err':'')} placeholder="+923001234567" value={f.whatsapp} onChange={e=>set('whatsapp',e.target.value)}/><Err k="whatsapp"/>
<p className="text-xs text-mute mt-1">Shown only after a founder accepts your request, or you accept theirs.</p></div></div>
<button className="btn w-full" disabled={busy}>{busy?'Saving...':'Save profile'}</button>
<button type="button" className="btn-ghost w-full" onClick={async()=>{await logout();r.push('/login')}}>Sign out</button></form>}
