'use client';
import {useState,useEffect} from 'react';import {useRouter} from 'next/navigation';import {Sparkles} from 'lucide-react';
import {useUser} from '@/lib/hooks';import {analyzeIdea,createPost} from '@/lib/api';import {CATS,LOCATIONS} from '@/lib/data';
import {SkillPicker,CommitmentCard,toast} from '@/components/ui';import TeamPuzzle from '@/components/TeamPuzzle';
const IDEA_MSG='Describe your idea in a full sentence: who is it for, and what problem does it solve?';
const catOf=s=>Object.keys(CATS).find(c=>CATS[c].includes(s));
export default function Create(){const r=useRouter();const{user}=useUser();
const[step,setStep]=useState(1);const[busy,setBusy]=useState('');
const[f,setF]=useState({startupName:'',idea:'',stage:'Idea',hoursPerWeek:10,investment:0,equity:10,location:'Remote'});
const[errs,setErrs]=useState({});const[team,setTeam]=useState([]);const[sugg,setSugg]=useState([]);const[hire,setHire]=useState([]);
useEffect(()=>{if(user)setTeam(user.skills)},[user]);
const set=(k,v)=>{setF({...f,[k]:v});if(errs[k])setErrs({...errs,[k]:undefined})};
const ideaOk=t=>t.trim().length>=15&&t.trim().split(/\s+/).length>=4;
const fail=er=>{setErrs(er);const el=document.getElementById(er.startupName?'sn':'id');el?.scrollIntoView({behavior:'smooth',block:'center'});el?.focus()};
const Err=({k})=>errs[k]?<p role="alert" className="text-red-600 dark:text-red-400 text-sm mt-1">{errs[k]}</p>:null;
const covered=Object.keys(CATS).filter(c=>team.some(s=>catOf(s)===c));
const options=Object.keys(CATS).filter(c=>!covered.includes(c)).map(c=>sugg.find(s=>s.category===c)||{category:c,role:c+' partner',skills:CATS[c].slice(0,2)});
const chosen=options.filter(o=>hire.includes(o.role));
const analyze=async()=>{if(!ideaOk(f.idea))return fail({idea:IDEA_MSG});
setBusy('ai');try{const a=await analyzeIdea(f.idea);setSugg(a.rolesNeeded);setF(x=>({...x,stage:a.stageGuess}));toast('Roles suggested')}catch(e){toast(e.message)}setBusy('')};
const to2=()=>{const er={};if(!f.startupName.trim())er.startupName='Enter your startup name.';if(!ideaOk(f.idea))er.idea=IDEA_MSG;if(er.startupName||er.idea)return fail(er);
setHire(options.filter(o=>sugg.some(s=>s.role===o.role)).map(o=>o.role));setStep(2)};
const to3=()=>chosen.length?setStep(3):toast('Pick at least one role to hire.');
const publish=async()=>{setBusy('pub');await createPost({...f,hoursPerWeek:+f.hoursPerWeek,investment:+f.investment,equity:+f.equity,rolesNeeded:chosen});toast('Published');r.push('/my-posts')};
const Num=({k,label,suffix})=><div><label className="label" htmlFor={k}>{label}</label><input id={k} type="number" min="0" className="input" value={f[k]} onChange={e=>set(k,e.target.value)}/></div>;
return <div className="max-w-2xl mx-auto space-y-5"><h1 className="font-display text-3xl">Post your startup</h1>
<ol className="flex gap-2 text-sm font-semibold">{['Idea','Skill gap','Commitments'].map((t,i)=><li key={t} className={'flex-1 text-center rounded-full py-2 '+(step===i+1?'bg-brand/15 border border-brand text-ink':step>i+1?'bg-card border border-line text-aqua':'bg-card border border-line text-mute')}>{i+1}. {t}</li>)}</ol>
{step===1&&<div className="card space-y-4">
<div><label className="label" htmlFor="sn">Startup name</label><input id="sn" aria-invalid={!!errs.startupName} className={'input '+(errs.startupName?'err':'')} value={f.startupName} onChange={e=>set('startupName',e.target.value)}/><Err k="startupName"/></div>
<div><label className="label" htmlFor="id">Your idea</label><textarea id="id" rows={4} aria-invalid={!!errs.idea} className={'input '+(errs.idea?'err':'')} value={f.idea} onChange={e=>set('idea',e.target.value)} placeholder="Example: An app that helps school owners track fees and remind parents on WhatsApp."/><Err k="idea"/></div>
<div><label className="label" htmlFor="st">Stage</label><select id="st" className="input" value={f.stage} onChange={e=>set('stage',e.target.value)}><option>Idea</option><option>Prototype</option><option>Launched</option></select></div>
<button className="btn-ghost w-full" onClick={analyze} disabled={!!busy}><Sparkles size={16}/>{busy==='ai'?'Analyzing your idea...':'Suggest roles with AI'}</button>
{sugg.length>0&&<div className="bg-ink/5 rounded-xl p-3"><p className="font-semibold mb-2">Suggested roles</p><div className="flex flex-wrap gap-2">{sugg.map(s=><span key={s.role} className="tag">{s.role}</span>)}</div></div>}
<button className="btn w-full" onClick={to2}>Continue to skill gap</button></div>}
{step===2&&<div className="space-y-4"><div className="card"><p className="label">Skills your team already has</p><SkillPicker value={team} onChange={setTeam}/></div>
<div className="card"><TeamPuzzle covered={covered}/></div>
<div className="card"><p className="label">Which missing roles will you hire?</p>{options.length?<div className="space-y-2">{options.map(o=><label key={o.role} className="flex gap-3 items-center rounded-xl border border-line p-3 cursor-pointer">
<input type="checkbox" checked={hire.includes(o.role)} onChange={e=>setHire(e.target.checked?[...hire,o.role]:hire.filter(x=>x!==o.role))}/><span><b>{o.role}</b> <span className="text-mute">in {o.category}</span></span></label>)}</div>:<p className="text-mute">Your team covers every area. Remove a skill above to post a role.</p>}</div>
<div className="flex gap-3"><button className="btn-ghost" onClick={()=>setStep(1)}>Back</button><button className="btn flex-1" onClick={to3}>Continue to commitments</button></div></div>}
{step===3&&<div className="space-y-4"><div className="card grid sm:grid-cols-2 gap-4">
<Num k="hoursPerWeek" label="Hours per week"/><Num k="investment" label="Investment expected (Rs)"/><Num k="equity" label="Equity offered (%)"/>
<div><label className="label" htmlFor="lo">Location</label><select id="lo" className="input" value={f.location} onChange={e=>set('location',e.target.value)}>{LOCATIONS.map(l=><option key={l}>{l}</option>)}</select></div></div>
<div className="card"><p className="label">Preview</p><p className="font-display text-xl">{f.startupName}</p><p className="text-mute mb-3">Hiring: {chosen.map(c=>c.role).join(', ')}</p><CommitmentCard p={f}/></div>
<div className="flex gap-3"><button className="btn-ghost" onClick={()=>setStep(2)}>Back</button><button className="btn flex-1" onClick={publish} disabled={!!busy}>{busy?'Publishing...':'Publish'}</button></div></div>}</div>}
