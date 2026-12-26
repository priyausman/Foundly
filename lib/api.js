// The ONLY file that talks to the backend. Same 17 function names as the mock version,
// so no screen had to change shape. Data lives in Supabase; AI runs in /api routes.
import {supabase,configured} from './supabase';
const ok=({data,error})=>{if(error)throw new Error(error.message);return data};
const pct=(skills,roles)=>{const n=[...new Set(roles.flatMap(r=>r.skills))];return n.length?Math.round(n.filter(s=>skills.includes(s)).length/n.length*100):0};
const toUser=r=>r&&{id:r.id,name:r.name||'',bio:r.bio||'',experience:r.experience,skills:r.skills||[],weeklyHours:r.weekly_hours,investmentCapacity:Number(r.investment_capacity),
 linkedinUrl:r.linkedin_url||'',githubUrl:r.github_url||'',whatsapp:r.whatsapp||'',isVerified:!!r.is_verified};
async function session(){if(!configured)throw new Error('Supabase is not set up yet. Add your keys to .env.local (see README).');
 const{data}=await supabase.auth.getSession();if(!data.session)throw new Error('Please sign in again.');return data.session}
// ---------- auth and profile ----------
export async function getCurrentUser(){if(!configured)return null;
 const{data:{session}}=await supabase.auth.getSession();if(!session)return null;
 let row=ok(await supabase.from('profiles').select('*').eq('id',session.user.id).maybeSingle());
 if(!row)row=ok(await supabase.from('profiles').insert({id:session.user.id,name:session.user.user_metadata?.full_name||''}).select().single());
 return toUser(row)}
export async function login(provider){if(!configured)throw new Error('Supabase is not set up yet. Add your keys to .env.local (see README).');
 const{error}=await supabase.auth.signInWithOAuth({provider,options:{redirectTo:window.location.origin+'/login'}});if(error)throw new Error(error.message)}
export async function logout(){await supabase.auth.signOut()}
export async function saveProfile(d){const s=await session();
 return toUser(ok(await supabase.from('profiles').update({name:d.name.trim(),bio:d.bio.trim(),experience:d.experience,skills:d.skills,
  weekly_hours:Number(d.weeklyHours)||0,investment_capacity:Number(d.investmentCapacity)||0,linkedin_url:(d.linkedinUrl||'').trim(),
  github_url:(d.githubUrl||'').trim(),whatsapp:d.whatsapp.trim()}).eq('id',s.user.id).select().single()))}
// ---------- helpers ----------
const me=async()=>{const u=await getCurrentUser();if(!u)throw new Error('Please sign in again.');return u};
async function profilesOf(ids){ids=[...new Set(ids)];if(!ids.length)return{};
 const rows=ok(await supabase.from('public_profiles').select('*').in('id',ids));return Object.fromEntries(rows.map(r=>[r.id,toUser(r)]))}
async function contactsOf(ids){ids=[...new Set(ids)];if(!ids.length)return{};
 const rows=ok(await supabase.rpc('contacts_for',{p_ids:ids}));return Object.fromEntries(rows.map(r=>[r.id,r.whatsapp]))}
const shape=(r,owners,u,requestCount=0)=>({id:r.id,ownerId:r.owner_id,startupName:r.startup_name,idea:r.idea,stage:r.stage,rolesNeeded:r.roles_needed,
 hoursPerWeek:r.hours_per_week,investment:Number(r.investment),equity:Number(r.equity),location:r.location,aiSummary:r.ai_summary||'',
 owner:{id:r.owner_id,name:owners[r.owner_id]?.name||'Founder',isVerified:!!owners[r.owner_id]?.isVerified},requestCount,matchPercent:pct(u.skills,r.roles_needed)});
// ---------- posts ----------
export async function getPosts(f={}){const u=await me();
 let q=supabase.from('posts').select('*').neq('owner_id',u.id).order('created_at',{ascending:false}).limit(100);
 if(f.location)q=q.eq('location',f.location);if(f.stage)q=q.eq('stage',f.stage);if(f.free)q=q.eq('investment',0);
 let rows=ok(await q);const s=(f.q||'').toLowerCase();
 if(s)rows=rows.filter(p=>(p.startup_name+' '+p.idea+' '+p.roles_needed.map(r=>r.role).join(' ')).toLowerCase().includes(s));
 if(f.category)rows=rows.filter(p=>p.roles_needed.some(r=>r.category===f.category));
 const owners=await profilesOf(rows.map(r=>r.owner_id));
 return rows.map(r=>shape(r,owners,u)).sort((a,b)=>b.matchPercent-a.matchPercent)}
export async function getPostById(id){const u=await me();
 const r=ok(await supabase.from('posts').select('*').eq('id',id).maybeSingle());if(!r)return null;
 const owners=await profilesOf([r.owner_id]);
 const total=(await supabase.from('requests').select('id',{count:'exact',head:true}).eq('post_id',id)).count||0;
 const mine=(await supabase.from('requests').select('id',{count:'exact',head:true}).eq('post_id',id).eq('applicant_id',u.id)).count||0;
 return {...shape(r,owners,u,r.owner_id===u.id?total:0),alreadyRequested:mine>0}}
export async function createPost(d){const u=await me();
 const r=ok(await supabase.from('posts').insert({owner_id:u.id,startup_name:d.startupName.trim(),idea:d.idea.trim(),stage:d.stage,roles_needed:d.rolesNeeded,
  hours_per_week:Number(d.hoursPerWeek),investment:Number(d.investment),equity:Number(d.equity),location:d.location,ai_summary:d.idea.trim().slice(0,80)}).select().single());
 return shape(r,{[u.id]:u},u)}
export async function getMyPosts(){const u=await me();
 const rows=ok(await supabase.from('posts').select('*').eq('owner_id',u.id).order('created_at',{ascending:false}));
 const reqs=rows.length?ok(await supabase.from('requests').select('post_id').in('post_id',rows.map(r=>r.id))):[];
 const count={};reqs.forEach(r=>{count[r.post_id]=(count[r.post_id]||0)+1});
 return rows.map(r=>shape(r,{[u.id]:u},u,count[r.id]||0))}
export async function deletePost(id){const u=await me();
 const rows=ok(await supabase.from('posts').delete().eq('id',id).eq('owner_id',u.id).select('id'));
 if(!rows.length)throw new Error('Only the owner can delete this post.')}
// ---------- requests ----------
export async function getRequestsForPost(postId){const u=await me();
 const p=ok(await supabase.from('posts').select('*').eq('id',postId).maybeSingle());
 if(!p||p.owner_id!==u.id)throw new Error('Only the owner can see these requests.');
 const reqs=ok(await supabase.from('requests').select('*').eq('post_id',postId).order('created_at',{ascending:true}));
 const people=await profilesOf(reqs.map(r=>r.applicant_id));
 const phones=await contactsOf(reqs.filter(r=>r.status==='accepted').map(r=>r.applicant_id));
 return {post:shape(p,{[u.id]:u},u,reqs.length),requests:reqs.map(r=>{const a={...people[r.applicant_id],whatsapp:phones[r.applicant_id]||''};
  return {id:r.id,postId:r.post_id,applicantId:r.applicant_id,message:r.message,status:r.status,applicant:a,matchPercent:pct(a.skills,p.roles_needed)}})}}
export async function sendRequest(postId,message){const u=await me();
 const{error}=await supabase.from('requests').insert({post_id:postId,applicant_id:u.id,message:message.trim()});
 if(error){if(error.code==='23505')throw new Error('You already sent a request for this startup.');
  if(error.code==='42501')throw new Error('You cannot apply to your own startup.');throw new Error(error.message)}}
const respond=async(id,s)=>{await session();ok(await supabase.rpc('respond_to_request',{p_request:id,p_status:s}))};
export const acceptRequest=id=>respond(id,'accepted');
export const rejectRequest=id=>respond(id,'rejected');
export async function cancelRequest(id){const u=await me();
 const rows=ok(await supabase.from('requests').delete().eq('id',id).eq('applicant_id',u.id).eq('status','pending').select('id'));
 if(!rows.length)throw new Error('Only pending requests can be cancelled.')}
async function postsFor(ids){return ids.length?ok(await supabase.from('posts').select('*').in('id',[...new Set(ids)])):[]}
export async function getMyApplications(){const u=await me();
 const reqs=ok(await supabase.from('requests').select('*').eq('applicant_id',u.id).order('created_at',{ascending:false}));
 const posts=await postsFor(reqs.map(r=>r.post_id));const owners=await profilesOf(posts.map(p=>p.owner_id));
 return reqs.map(r=>({r,p:posts.find(x=>x.id===r.post_id)})).filter(x=>x.p)
  .map(({r,p})=>({id:r.id,postId:r.post_id,applicantId:r.applicant_id,message:r.message,status:r.status,post:shape(p,owners,u)}))}
export async function getMatches(){const u=await me();
 const reqs=ok(await supabase.from('requests').select('*').eq('status','accepted'));
 const posts=await postsFor(reqs.map(r=>r.post_id));
 const rows=reqs.map(r=>({r,p:posts.find(x=>x.id===r.post_id)})).filter(x=>x.p).map(({r,p})=>({r,p,personId:p.owner_id===u.id?r.applicant_id:p.owner_id,role:p.owner_id===u.id?'Applicant':'Founder'}));
 const people=await profilesOf(rows.map(x=>x.personId).concat(posts.map(p=>p.owner_id)));
 const phones=await contactsOf(rows.map(x=>x.personId));
 return rows.map(x=>({id:x.r.id,person:{...people[x.personId],whatsapp:phones[x.personId]||''},post:shape(x.p,people,u),role:x.role}))}
// ---------- AI (server routes; they fall back to rules if the AI is off or the daily limit is reached) ----------
async function callAI(path,body){const s=await session();
 const res=await fetch(path,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+s.access_token},body:JSON.stringify(body)});
 const j=await res.json().catch(()=>({}));if(!res.ok)throw new Error(j.error||'AI is unavailable right now.');return j}
export const analyzeIdea=idea=>callAI('/api/analyze-idea',{idea});
export const generateIcebreaker=postId=>callAI('/api/icebreaker',{postId});
