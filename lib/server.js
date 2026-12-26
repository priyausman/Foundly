// Server-only helpers for the /api routes. Never import this file from a screen.
import {createClient} from '@supabase/supabase-js';
import {CATS} from './data';
export const STAGES=['Idea','Prototype','Launched'];
export async function requireUser(req){
 const token=(req.headers.get('authorization')||'').replace(/^Bearer /i,'');if(!token)return null;
 const sb=createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  {global:{headers:{Authorization:'Bearer '+token}},auth:{persistSession:false,autoRefreshToken:false}});
 const{data,error}=await sb.auth.getUser(token);if(error||!data.user)return null;return{sb,user:data.user}}
export async function underLimit(sb){
 const{data,error}=await sb.rpc('bump_ai_usage',{p_limit:Number(process.env.AI_DAILY_LIMIT||30)});return !error&&data===true}
export const aiEnabled=()=>!!process.env.ANTHROPIC_API_KEY;
export async function askAI(system,user,max=600){
 try{const r=await fetch('https://api.anthropic.com/v1/messages',{method:'POST',
  headers:{'content-type':'application/json','x-api-key':process.env.ANTHROPIC_API_KEY,'anthropic-version':'2023-06-01'},
  body:JSON.stringify({model:process.env.AI_MODEL||'claude-haiku-5-5',max_tokens:max,system,messages:[{role:'user',content:user}]}),signal:AbortSignal.timeout(20000)});
  if(!r.ok)return null;const j=await r.json();return j.content?.find(c=>c.type==='text')?.text||null}catch{return null}}
export function parseJSON(t){const m=t&&t.match(/\{[\s\S]*\}/);if(!m)return null;try{return JSON.parse(m[0])}catch{return null}}
// Keep only roles that use OUR fixed categories and skills (never trust raw AI output).
export function cleanRoles(raw){const seen=new Set(),out=[];
 for(const r of Array.isArray(raw)?raw:[]){const c=r?.category;if(!CATS[c]||seen.has(c))continue;
  const skills=(Array.isArray(r.skills)?r.skills:[]).filter(s=>CATS[c].includes(s));if(!skills.length)continue;
  seen.add(c);out.push({category:c,role:String(r.role||c+' partner').slice(0,60),skills})}
 return out.slice(0,5)}
const R=(category,role,skills)=>({category,role,skills});
export function ruleRoles(idea){const t=idea.toLowerCase();const app=/app|mobile|android/.test(t);
 const roles=[R('Technology',app?'Mobile Developer':'Backend Developer',app?['Mobile','Backend']:['Web','Backend']),R('Design','UI/UX Designer',['UI/UX','Branding']),R('Marketing','Growth Marketer',['Social Media','Content'])];
 if(/sell|shop|market|customer|food|delivery|farm|school|fee/.test(t))roles.push(R('Business','Sales Lead',['Sales']));
 if(/pay|money|fund|budget|fee|price/.test(t))roles.push(R('Finance','Finance Partner',['Accounting']));
 return {rolesNeeded:roles,stageGuess:'Idea',oneLineSummary:idea.slice(0,90)}}
export const templateMessage=(profile,post,ownerName)=>{
 const s=(profile.skills||[]).slice(0,3).join(', ')||'my skills';
 return `Hi ${(ownerName||'there').split(' ')[0]}, I am interested in ${post.startup_name}. I work in ${s} and can give about ${profile.weekly_hours} hours a week, which fits your need of ${post.hours_per_week}. Could we talk about the ${post.roles_needed[0].role} role?`};
