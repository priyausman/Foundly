'use client';
import Link from 'next/link';import {usePathname} from 'next/navigation';
import ThemeToggle from './ThemeToggle';import {Home,PlusCircle,Layers,Send,Users,User} from 'lucide-react';
const L=[['/','Feed',Home],['/create','Create',PlusCircle],['/my-posts','My posts',Layers],['/applications','Applied',Send],['/matches','Matches',Users],['/profile','Profile',User]];
export default function Navbar(){const path=usePathname();if(path==='/login')return <ThemeToggle className="fixed top-4 right-4 z-30"/>;const on=h=>h==='/'?path==='/':path.startsWith(h);
return <><header className="hidden md:block border-b border-line bg-card"><div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
<Link href="/" className="font-display text-2xl">Foundly</Link>
<nav className="flex gap-1">{L.map(([h,t])=><Link key={h} href={h} className={'px-4 py-2 rounded-full font-medium '+(on(h)?'bg-ink/10 text-ink':'text-mute hover:text-ink')}>{t}</Link>)}</nav><ThemeToggle/></div></header><ThemeToggle className="md:hidden fixed top-3 right-3 z-30"/>
<nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-card border-t border-line grid grid-cols-6">{L.map(([h,t,I])=><Link key={h} href={h} className={'flex flex-col items-center py-2 text-[11px] '+(on(h)?'text-ink font-bold':'text-mute')}><I size={22}/>{t}</Link>)}</nav></>}
