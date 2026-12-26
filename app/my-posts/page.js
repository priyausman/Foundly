'use client';
import {useState} from 'react';import Link from 'next/link';import {Trash2} from 'lucide-react';
import {useUser,useLoad} from '@/lib/hooks';import {getMyPosts,deletePost} from '@/lib/api';
import {Empty,Skeleton,Modal,CommitmentCard,toast} from '@/components/ui';
export default function MyPosts(){const{ready}=useUser();const{data,loading,reload}=useLoad(()=>ready?getMyPosts():Promise.resolve([]),[ready]);
const[d,setD]=useState(null);const[busy,setBusy]=useState(false);
const doDelete=async()=>{setBusy(true);try{await deletePost(d.id);toast('Post deleted');reload()}catch(e){toast(e.message)}setD(null);setBusy(false)};
return <div className="space-y-5"><h1 className="font-display text-3xl">My posts</h1>
{loading?<Skeleton n={2}/>:data.length?<div className="grid gap-4 md:grid-cols-2">{data.map(p=><div key={p.id} className="card space-y-3"><div><h2 className="font-display text-xl">{p.startupName}</h2><p className="text-mute">{p.aiSummary}</p></div>
<CommitmentCard p={p}/>
<div className="flex gap-2"><Link className="btn flex-1" href={'/requests/'+p.id}>{p.requestCount} requests</Link>
<button className="btn-ghost !px-3 text-red-600 dark:text-red-400" onClick={()=>setD(p)} aria-label={'Delete '+p.startupName} title="Delete post"><Trash2 size={18}/></button></div></div>)}</div>
:<Empty title="You have not posted a startup yet" text="Tell people what you are building and who you need."><Link className="btn" href="/create">Post your startup</Link></Empty>}
{d&&<Modal title={'Delete '+d.startupName+'?'} onClose={()=>setD(null)}>
<p className="text-mute mb-4">This removes the post from the feed{d.requestCount?' and deletes its '+d.requestCount+(d.requestCount===1?' request':' requests')+', including any accepted matches':''}. You cannot undo this.</p>
<div className="flex gap-3"><button className="btn-ghost flex-1" onClick={()=>setD(null)}>Keep post</button>
<button className="btn flex-1 !bg-red-600 hover:!shadow-none" onClick={doDelete} disabled={busy}>{busy?'Deleting...':'Delete post'}</button></div></Modal>}</div>}
