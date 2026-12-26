'use client';
import {useState} from 'react';import {Search} from 'lucide-react';
import {useUser,useLoad} from '@/lib/hooks';import {getPosts} from '@/lib/api';
import {CATS,LOCATIONS} from '@/lib/data';import PostCard from '@/components/PostCard';import {Empty,Skeleton} from '@/components/ui';
export default function Feed(){const{ready}=useUser();const[f,setF]=useState({q:'',category:'',location:'',stage:'',free:false});
const set=(k,v)=>setF({...f,[k]:v});
const{data,loading}=useLoad(()=>ready?getPosts(f):Promise.resolve([]),[ready,JSON.stringify(f)]);
const Sel=({k,label,opts})=><select aria-label={label} className="input !w-auto" value={f[k]} onChange={e=>set(k,e.target.value)}><option value="">{label}</option>{opts.map(o=><option key={o}>{o}</option>)}</select>;
return <div className="space-y-5"><div><h1 className="font-display text-3xl">Startups looking for a co-founder</h1><p className="text-mute">Sorted by how well your skills match.</p></div>
<div className="space-y-3"><div className="relative"><Search size={18} className="absolute left-3 top-3.5 text-mute"/><input className="input pl-10" placeholder="Search startups or roles" aria-label="Search" value={f.q} onChange={e=>set('q',e.target.value)}/></div>
<div className="flex flex-wrap gap-2 items-center"><Sel k="category" label="Any role" opts={Object.keys(CATS)}/><Sel k="location" label="Any location" opts={LOCATIONS}/><Sel k="stage" label="Any stage" opts={['Idea','Prototype','Launched']}/>
<label className="chip bg-card gap-2 cursor-pointer"><input type="checkbox" checked={f.free} onChange={e=>set('free',e.target.checked)}/>No investment needed</label></div></div>
{loading?<Skeleton/>:data.length?<div className="grid gap-4 md:grid-cols-2">{data.map(p=><PostCard key={p.id} p={p}/>)}</div>
:<Empty title="No startups match your filters yet" text="Clear a filter, or post your own startup."><button className="btn-ghost" onClick={()=>setF({q:'',category:'',location:'',stage:'',free:false})}>Clear filters</button></Empty>}</div>}
