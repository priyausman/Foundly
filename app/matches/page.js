'use client';
import Link from 'next/link';import {useUser,useLoad} from '@/lib/hooks';import {getMatches} from '@/lib/api';
import {Empty,Skeleton,Verified,wa} from '@/components/ui';
export default function Matches(){const{ready}=useUser();const{data,loading}=useLoad(()=>ready?getMatches():Promise.resolve([]),[ready]);
return <div className="space-y-5 max-w-2xl mx-auto"><h1 className="font-display text-3xl">Matches</h1>
{loading?<Skeleton n={2}/>:data.length?data.map(m=><div key={m.id} className="card flex justify-between items-center gap-3 flex-wrap">
<div><p className="font-display text-xl flex items-center gap-2">{m.person.name}{m.person.isVerified&&<Verified/>}</p><p className="text-sm text-mute">{m.role} for {m.post.startupName}</p></div>
<a className="btn" href={wa(m.person.whatsapp)} target="_blank" rel="noreferrer">Chat on WhatsApp</a></div>)
:<Empty title="No matches yet" text="When a founder accepts you, or you accept an applicant, they appear here."><Link className="btn" href="/">Browse startups</Link></Empty>}</div>}
