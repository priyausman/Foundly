import './globals.css';
import Navbar from '@/components/Navbar';
import {Toaster} from '@/components/ui';
export const metadata={title:'Foundly',description:'Find the co-founder your startup is missing.'};
export default function Root({children}){return(<html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}"}}/>
<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet"/>
<meta name="viewport" content="width=device-width, initial-scale=1"/></head>
<body><Navbar/><main className="max-w-5xl mx-auto px-4 pt-16 md:pt-6 pb-28 md:pb-12">{children}</main><Toaster/></body></html>)}
