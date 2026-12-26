'use client';
import {useState} from 'react';import Link from 'next/link';import {useParams} from 'next/navigation';
import {useUser,useLoad} from '@/lib/hooks';import {getRequestsForPost,acceptRequest,rejectRequest} from '@/lib/api';
import {MatchBadge,StatusBadge,Verified,Modal,Empty,Skeleton,toast,money,wa} from '@/components/ui';
const TABS=[['pending','Pending'],['accepted','Accepted'],['rejected','Rejected']];
const EMPTY={pending:['No pending requests','New requests that need your decision appear here.'],accepted:['No one accepted yet','People you accept appear here with a WhatsApp button.'],rejected:['No rejected requests','Requests you reject appear here.']};
export default function Requests(){const{postId}=useParams();const{ready}=useUser();
const{data,loading,reload}=useLoad(()=>ready?getRequestsForPost(postId):Promise.resolve(null),[ready,postId]);
const[vo,setVo]=useState(false);const[sel,setSel]=useState(null);const[tab,setTab]=useState('pending');
if(!ready||loading||!data)return <Skeleton n={2}/>;
const all=data.requests.filter(r=>!vo||r.applicant.isVerified);
const count=s=>all.filter(r=>r.status===s).length;const list=all.filter(r=>r.status===tab);
const act=async(fn,id,m)=>{try{await fn(id);toast(m);reload()}catch(e){toast(e.message)}};
return <div className="max-w-2xl mx-auto space-y-5"><Link href="/my-posts" className="text-sm text-mute hover:text-ink font-semibold">Back to my posts</Link>
<h1 className="font-display text-3xl">Requests for {data.post.startupName}</h1>
<div role="tablist" className="flex gap-2">{TABS.map(([k,t])=><button key={k} role="tab" aria-selected={tab===k} onClick={()=>setTab(k)}
className={'rounded-full border px-4 py-2 text-sm font-semibold '+(tab===k?'bg-ink/10 border-line text-ink':'border-transparent text-mute hover:text-ink')}>{t} ({count(k)})</button>)}</div>
<label className="chip bg-card gap-2 cursor-pointer w-fit"><input type="checkbox" checked={vo} onChange={e=>setVo(e.target.checked)}/>Verified only</label>
{list.length?list.map(r=><div key={r.id} className="card space-y-3"><div className="flex justify-between gap-3 items-start"><div>
<button className="font-display text-xl text-left underline decoration-brand decoration-2" onClick={()=>setSel(r)}>{r.applicant.name}</button>
<p className="text-sm text-mute flex items-center gap-2">{r.applicant.experience}, {r.applicant.weeklyHours} hrs/week {r.applicant.isVerified&&<Verified/>}</p></div><MatchBadge n={r.matchPercent}/></div>
<div className="flex flex-wrap gap-2">{r.applicant.skills.map(s=><span key={s} className="tag">{s}</span>)}</div>
<p className="text-mute">{r.message}</p>
{r.status==='pending'?<div className="flex gap-3"><button className="btn flex-1" onClick={()=>act(acceptRequest,r.id,'Accepted')}>Accept</button><button className="btn-ghost flex-1" onClick={()=>act(rejectRequest,r.id,'Rejected')}>Reject</button></div>
:<div className="flex items-center justify-between gap-3"><StatusBadge s={r.status}/>{r.status==='accepted'&&<a className="btn" href={wa(r.applicant.whatsapp)} target="_blank" rel="noreferrer">Chat on WhatsApp</a>}</div>}</div>)
:<Empty title={vo?'No verified applicants here':EMPTY[tab][0]} text={vo?'Turn off Verified only to see everyone.':EMPTY[tab][1]}/>}
{sel&&<Modal title={sel.applicant.name} onClose={()=>setSel(null)}><p className="text-mute mb-2">{sel.applicant.experience}</p><p className="mb-3">{sel.applicant.bio}</p>
<p className="text-sm text-mute">Can give <b className="text-ink">{sel.applicant.weeklyHours} hrs/week</b> and invest up to <b className="text-ink">{money(sel.applicant.investmentCapacity)}</b>.</p></Modal>}</div>}
