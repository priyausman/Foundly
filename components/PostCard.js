import Link from 'next/link';
import {Verified,MatchBadge,CommitmentCard} from './ui';
export default function PostCard({p}){return <Link href={'/posts/'+p.id} className="card block hover:border-brand/50 transition-colors">
<div className="flex justify-between gap-3 items-start"><div><h3 className="font-display text-xl leading-tight">{p.startupName}</h3>
<p className="text-sm text-mute flex flex-wrap items-center gap-x-2">By {p.owner.name}{p.owner.isVerified&&<Verified/>}<span className="chip py-0">{p.stage}</span></p></div><MatchBadge n={p.matchPercent}/></div>
<p className="my-3 text-ink">{p.aiSummary}</p>
<div className="flex flex-wrap gap-2 mb-3">{p.rolesNeeded.map(r=><span key={r.role} className="tag">{r.role}</span>)}</div><CommitmentCard p={p}/></Link>}
