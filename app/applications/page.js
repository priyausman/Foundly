'use client';
import {useState} from 'react';import Link from 'next/link';
import {useUser,useLoad} from '@/lib/hooks';import {getMyApplications,cancelRequest} from '@/lib/api';
import {StatusBadge,Empty,Skeleton,Modal,toast} from '@/components/ui';
const NOTE={pending:'Request sent. Waiting for the founder.',accepted:'Accepted. You can chat now.',rejected:'The founder did not select this request.'};
export default function Applications(){const{ready}=useUser();const{data,loading,reload}=useLoad(()=>ready?getMyApplications():Promise.resolve([]),[ready]);
const[c,setC]=useState(null);const[busy,setBusy]=useState(false);
const doCancel=async()=>{setBusy(true);try{await cancelRequest(c.id);toast('Request cancelled');reload()}catch(e){toast(e.message)}setC(null);setBusy(false)};
return <div className="space-y-5 max-w-2xl mx-auto"><h1 className="font-display text-3xl">My applications</h1>
{loading?<Skeleton n={2}/>:data.length?data.map(r=><div key={r.id} className="card space-y-3">
<div className="flex justify-between items-start gap-3"><div><Link href={'/posts/'+r.post.id} className="font-display text-xl hover:underline">{r.post.startupName}</Link><p className="text-sm text-mute">{NOTE[r.status]}</p></div><StatusBadge s={r.status}/></div>
<p className="text-mute line-clamp-2">{r.message}</p>
{r.status==='pending'&&<button className="btn-ghost" onClick={()=>setC(r)}>Cancel request</button>}
{r.status==='accepted'&&<Link className="btn" href="/matches">Go to matches</Link>}</div>)
:<Empty title="You have not applied anywhere yet" text="Browse startups and tap I'm interested."><Link className="btn" href="/">Browse startups</Link></Empty>}
{c&&<Modal title="Cancel this request?" onClose={()=>setC(null)}><p className="text-mute mb-4">Your message to {c.post.owner.name} for {c.post.startupName} will be withdrawn. You can apply again later.</p>
<div className="flex gap-3"><button className="btn-ghost flex-1" onClick={()=>setC(null)}>Keep request</button><button className="btn flex-1" onClick={doCancel} disabled={busy}>{busy?'Cancelling...':'Cancel request'}</button></div></Modal>}</div>}
