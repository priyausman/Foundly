import {CATS} from '@/lib/data';
// Ring with one piece per skill category: indigo = covered, pulsing cyan = missing.
export default function TeamPuzzle({covered}){const cats=Object.keys(CATS),seg=251.3/cats.length,score=Math.round(covered.length/cats.length*100);
return <div className="flex items-center gap-5">
<svg viewBox="0 0 100 100" className="w-32 h-32 shrink-0 -rotate-90" role="img" aria-label={'Team is '+score+'% complete'}>
{cats.map((c,i)=>{const ok=covered.includes(c);return <circle key={c} cx="50" cy="50" r="40" fill="none" strokeWidth="12"
style={{stroke:ok?'rgb(var(--brand))':'rgb(var(--aqua))'}} className={ok?'':'animate-pulse'} strokeDasharray={`${seg-3} ${251.3-seg+3}`} strokeDashoffset={-i*seg}/>})}
<text x="50" y="50" transform="rotate(90 50 50)" textAnchor="middle" dominantBaseline="central" className="fill-ink font-bold" fontSize="18">{score}%</text></svg>
<ul className="text-sm space-y-1">{cats.map(c=>{const ok=covered.includes(c);return <li key={c} className="flex items-center gap-2"><span className={'w-2 h-2 rounded-full '+(ok?'bg-brand':'bg-aqua')}/><span className={ok?'text-ink font-semibold':'text-mute'}>{c}</span><span className="text-xs text-mute">{ok?'covered':'missing'}</span></li>})}</ul></div>}
