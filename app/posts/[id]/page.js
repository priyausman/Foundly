'use client';
import {useState} from 'react';import Link from 'next/link';import {useParams} from 'next/navigation';import {Sparkles} from 'lucide-react';
import {useUser,useLoad} from '@/lib/hooks';import {getPostById,generateIcebreaker,sendRequest} from '@/lib/api';
import {CommitmentCard,MatchBadge,Verified,Modal,Skeleton,Empty,toast} from '@/components/ui';
export default function Post(){const{id}=useParams();const{user,ready}=useUser();
const{data:p,loading,reload}=useLoad(()=>ready?getPostById(id):Promise.resolve(null),[ready,id]);
const[open,setOpen]=useState(false);const[msg,setMsg]=useState('');const[busy,setBusy]=useState('');
if(!ready||loading)return <Skeleton n={1}/>;
if(!p)return <Empty title="Startup not found" text="It may have been removed."><Link className="btn" href="/">Back to feed</Link></Empty>;
const mine=p.owner.id===user.id;
const write=async()=>{setBusy('ai');try{const r=await generateIcebreaker(id);setMsg(r.message)}catch(e){toast(e.message)}setBusy('')};
const send=async()=>{if(msg.trim().length<10)return toast('Write a short message first.');setBusy('send');
try{await sendRequest(id,msg);toast('Request sent');setOpen(false);reload()}catch(e){toast(e.message)}setBusy('')};
return <div className="max-w-2xl mx-auto space-y-5"><Link href="/" className="text-sm text-mute hover:text-ink font-semibold">Back to feed</Link>
<div className="flex justify-between gap-3 items-start"><div><h1 className="font-display text-4xl">{p.startupName}</h1>
<p className="text-mute flex items-center gap-2 flex-wrap">By {p.owner.name}{p.owner.isVerified&&<Verified/>}<span className="chip py-0">{p.stage}</span></p></div>{!mine&&<MatchBadge n={p.matchPercent}/>}</div>
<p className="text-lg">{p.idea}</p><CommitmentCard p={p}/>
<div className="card"><h2 className="font-display text-xl mb-3">Roles needed</h2><div className="space-y-3">{p.rolesNeeded.map(r=><div key={r.role}><p className="font-semibold">{r.role} <span className="text-mute font-normal">in {r.category}</span></p>
<div className="flex flex-wrap gap-2 mt-1">{r.skills.map(s=>{const has=user.skills.includes(s);return <span key={s} className={has?'tag':'chip'}>{has?'You have ':'Needs '}{s}</span>})}</div></div>)}</div></div>
{mine?<Link className="btn" href={'/requests/'+p.id}>View {p.requestCount} requests</Link>
:p.alreadyRequested?<button className="btn" disabled>Request sent</button>:<button className="btn w-full" onClick={()=>setOpen(true)}>I'm interested</button>}
{open&&<Modal title="Tell them why you fit" onClose={()=>setOpen(false)}>
<textarea className="input" rows={6} aria-label="Your message" value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Introduce yourself in two or three lines."/>
<div className="flex flex-wrap gap-2 mt-3"><button className="btn-ghost" onClick={write} disabled={!!busy}><Sparkles size={16}/>{busy==='ai'?'Writing...':msg?'Regenerate':'Write for me'}</button>
<button className="btn" onClick={send} disabled={!!busy}>{busy==='send'?'Sending...':'Send request'}</button></div>
<p className="text-xs text-mute mt-2">The draft uses only your saved profile. Edit it before you send.</p></Modal>}</div>}
