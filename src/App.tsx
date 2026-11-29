import React,{useEffect,useState} from 'react';
import {HeroSection} from './components/HeroSection';
import {HomeColumns} from './components/HomeColumns';
import {ArchiveTab} from './components/ArchiveTab';
import {ToFollowTab} from './components/ToFollowTab';
import {WelcomeModal} from './components/WelcomeModal';
import {trackPage} from './lib/analytics';
type Tab='home'|'welcome'|'to-follow'|'archive'|'contact';
export default function App(){
 const [activeTab,setActiveTab]=useState<Tab>('home');
 const [welcome,setWelcome]=useState(false);
 const [featured,setFeatured]=useState(false);
 const change=(tab:Tab)=>{setActiveTab(tab);setFeatured(false);window.scrollTo({top:tab==='home'?0:Math.min(window.innerWidth*300/1011,440),behavior:'smooth'});};
 useEffect(()=>{trackPage(activeTab==='home'?'/':'/'+activeTab,activeTab+' — Austrian Forgotten Composers');},[activeTab]);
 return <div className="w-full min-h-screen bg-[#FAF8F5] text-stone-900 flex flex-col selection:bg-amber-200 selection:text-stone-900">
 <HeroSection activeTab={activeTab} onTabChange={change} onOpenWelcome={()=>setWelcome(true)}/>
 <main className="flex-1">
 {activeTab==='home'&&!featured&&<HomeColumns onOpenFeatured={()=>setFeatured(true)} onOpenArchive={()=>change('archive')} onOpenToFollow={()=>change('to-follow')}/>}
 {activeTab==='home'&&featured&&<section className="max-w-4xl mx-auto p-8 sm:p-12"><div className="bg-white border border-stone-200 rounded-xl p-8"><h2 className="font-serif text-3xl font-bold text-amber-950">Featured Post</h2><p className="font-serif text-lg mt-5">Our first featured Austrian composer will be introduced here.</p><button className="mt-6 font-serif text-amber-900 cursor-pointer" onClick={()=>setFeatured(false)}>Back to Home</button></div></section>}
 {activeTab==='archive'&&<ArchiveTab/>}{activeTab==='to-follow'&&<ToFollowTab/>}
 {activeTab==='contact'&&<section className="max-w-2xl mx-auto px-4 py-12"><div className="bg-white border-2 border-stone-300 rounded-lg p-6 sm:p-8 shadow-sm"><h2 className="font-serif text-3xl font-bold border-b border-stone-200 pb-4">Contact &amp; Enquiries</h2><p className="font-serif text-lg mt-5">Feedback, corrections and information about surviving scores are welcome.</p><p className="font-serif text-lg mt-4">Martin Walsh BA (Mus)</p><a className="block mt-3 text-amber-900 underline break-all" href="mailto:martinrobertwalsh@gmail.com">martinrobertwalsh@gmail.com</a></div></section>}
 </main><footer className="w-full bg-[#1F1C18] text-stone-400 py-5 px-4 text-center font-serif border-t border-stone-800"><p className="text-amber-200 text-sm tracking-wider uppercase font-semibold">Forgotten Composers: Austrian Orchestral Music 1859–1950</p><p className="text-xs mt-2">Enquiries: <a href="mailto:martinrobertwalsh@gmail.com" className="hover:text-amber-300">martinrobertwalsh@gmail.com</a></p></footer>
 <WelcomeModal isOpen={welcome} onClose={()=>setWelcome(false)}/></div>;
}
