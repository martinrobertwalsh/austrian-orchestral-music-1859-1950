import {CompactRecordingPage} from './CompactRecordingPage';

import React,{useEffect,useState} from 'react';
import {X,ArrowUp} from 'lucide-react';
import {SkinnedYouTubePlayer} from './SkinnedYouTubePlayer';
import {useYouTubeWorkPlayer} from '../utils/youtubePlayer';
const movements=[{"label":"1st mov","seconds":0},{"label":"2nd mov","seconds":556.1991875},{"label":"3rd mov","seconds":1084.6302083333335},{"label":"4th mov","seconds":1381.2245000000003}];
export function ReinholdPost({onBack}:{onBack:()=>void}){
 const overture=useYouTubeWorkPlayer('ErS15oiRIck');const intermezzo=useYouTubeWorkPlayer('yScCyWfnOMQ');const player=useYouTubeWorkPlayer('3wvUJXQe8Go');const [portraitOpen,setPortraitOpen]=useState(false);const portrait=import.meta.env.BASE_URL+'assets/reinhold-portrait.webp';
 useEffect(()=>{if(!portraitOpen)return;const close=(event:KeyboardEvent)=>{if(event.key==='Escape')setPortraitOpen(false);};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close);},[portraitOpen]);
 return <CompactRecordingPage><article id="reinhold-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8"><div className="max-w-4xl mx-auto"><header className="mb-8 pb-6 border-b border-stone-200"><h1 className="font-serif text-3xl sm:text-4xl md:text-5xl">Hugo Reinhold (1854–1935)</h1></header>
 <div className="mb-8 space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
  <p>Hugo Reinhold (1854–1935) was an Austrian composer, pianist and teacher. Born in Vienna, he sang as a boy in the Imperial Court Chapel. He entered the conservatory of the Gesellschaft der Musikfreunde in 1868, where his teachers included Anton Bruckner, Otto Dessoff and Julius Epstein. He graduated with distinction in piano and composition in 1874.</p>
  <p>Reinhold went on to teach piano in Vienna. His output included orchestral music, chamber works and piano pieces. His Symphony dates from his established career, but his orchestral music had already attracted attention when he was a young man. The early Grove dictionary recorded warm audience responses and cited a Viennese critic who admired the delicacy of his writing.</p>
 </div>
 <div className="flex flex-col sm:flex-row items-start gap-8 mb-8"><div data-work-about={0} data-work-movements={["Allegro molto","Tempo di Marcia","Tempo di Menuetto","Rondo: Vivace"]} className="font-serif text-lg sm:text-xl leading-relaxed"><p><strong className="not-italic">Symphony in C major</strong> was first published in 1892.</p>
  <p className="text-sm text-stone-700">Digital realisation by Martin Robert Walsh.</p><button type="button" onClick={() => { player.togglePlay(); }} className="audio-work-link mt-5 px-3 py-2 bg-white border border-stone-300 rounded cursor-pointer">Symphony in C major</button>
<div data-top-movement-controls="" className="top-movement-controls mt-4 flex flex-wrap items-center justify-start gap-2">{movements.map(movement=><button key={movement.label} type="button" onClick={()=>player.seekWithFade(movement.seconds)} title={'Play '+movement.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-amber-50 text-stone-900 border border-stone-300 rounded shadow-sm font-serif text-xs sm:text-sm cursor-pointer"><svg aria-hidden="true" viewBox="0 0 12 14" className="w-2.5 h-3 text-amber-900" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M2 1.5 10 7 2 12.5Z"/></svg>{movement.label}</button>)}</div>
<button type="button" onClick={()=>overture.togglePlay()} className="audio-work-link mt-3 px-3 py-2 bg-white border border-stone-300 rounded cursor-pointer">Concert Overture</button>
<button type="button" onClick={()=>intermezzo.togglePlay()} className="audio-work-link mt-3 px-3 py-2 bg-white border border-stone-300 rounded cursor-pointer">Intermezzo Scherzoso</button></div></div>
 <SkinnedYouTubePlayer title="Symphony in C major (1892)" videoId="3wvUJXQe8Go" composerId="reinhold" waveformSource="https://archive.org/download/reinhold-symphony/Reinhold%20Symphony.mp3" fallbackDuration={1873.3455} player={player} showBack={true}  id="reinhold-symphony-player-container"/>
 <div className="mt-4 flex flex-wrap items-center justify-start gap-2">{movements.map(movement=><button key={movement.label} type="button" onClick={()=>player.seekWithFade(movement.seconds)} title={'Play '+movement.label} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-amber-50 text-stone-900 border border-stone-300 rounded shadow-sm font-serif text-xs sm:text-sm cursor-pointer"><svg aria-hidden="true" viewBox="0 0 12 14" className="w-2.5 h-3 text-amber-900" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M2 1.5 10 7 2 12.5Z"/></svg>{movement.label}</button>)}</div>
 <section data-work-about={1} className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
  <h3 className="font-serif text-3xl font-semibold leading-tight text-black">Concert Overture (1882)</h3>
  <p className="text-[#89651f]">Single movement</p>
  <h4 className="font-semibold text-amber-900">Work notes</h4>
  <p>Reinhold wrote this independent concert overture in A minor. Albert Gutmann published it in Vienna in 1882 as Op. 32, and a version for piano four hands also appeared. Its title identifies it as an overture for the concert hall.</p>
  <p className="text-sm text-stone-700">Digital realisation by Martin Robert Walsh.</p>
  <h4 className="font-semibold text-amber-900">Early performances</h4>
  <p>A December 1885 programme printed in the <em>Wiesbadener Bade-Blatt</em> lists it as the opening work in a subscription concert of the municipal orchestra, conducted by Louis Lüstner. The programme also included music by Massenet, Schumann and Johann Strauss.</p>
 </section>
 <section data-work-about={2} className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
  <h3 className="font-serif text-3xl font-semibold leading-tight text-black">Intermezzo Scherzoso (1882)</h3>
  <p className="text-[#89651f]">Single movement</p>
  <h4 className="font-semibold text-amber-900">Work notes</h4>
  <p>This orchestral scherzo appeared in the 1882 music trade catalogue as Op. 29. Its playful title describes the character of the piece. Reinhold also used the title <em>Intermezzo scherzoso</em> for a separate solo piano work, Op. 14.</p>
  <p className="text-sm text-stone-700">℗ 2022 Martin Robert Walsh — digital realisation.</p>
  <h4 className="font-semibold text-amber-900">Early reception</h4>
  <p>Wilhelm Gericke introduced it at the Gesellschaft concerts in Vienna. Writing on 12 January 1882, Eduard Hanslick found little that was strikingly original, but praised the work's lively character and effective orchestral colour. The Wiener Concertverein programmed it again in January 1903.</p>
 </section>
 <section className="mt-8"><SkinnedYouTubePlayer title="Concert Overture (1882)" videoId="ErS15oiRIck" composerId="reinhold" waveformSource="https://archive.org/download/reinhold-concert-overture/Reinhold%20Concert%20Overture.mp3" fallbackDuration={519.31425} player={overture} showBack={false}  id="reinhold-overture-player-container"/></section>
 <section className="mt-8"><SkinnedYouTubePlayer title="Intermezzo Scherzoso (1882)" videoId="yScCyWfnOMQ" composerId="reinhold" waveformSource="https://archive.org/download/reinhold-intermezzo-scherzoso/Reinhold%20Intermezzo%20Scherzoso.mp3" fallbackDuration={439.06625} player={intermezzo} showBack={false}  id="reinhold-intermezzo-player-container"/></section>
 <div className="mt-10 pt-6 border-t border-stone-300"><button type="button" onClick={()=>document.getElementById('reinhold-post')?.scrollIntoView({behavior:'smooth'})} className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-stone-300 rounded font-serif cursor-pointer"><ArrowUp className="w-4 h-4"/>Return to top</button></div>
 {portraitOpen&&<div className="fixed inset-0 z-[70] bg-stone-950/80 flex items-center justify-center p-4" onClick={()=>setPortraitOpen(false)}><div role="dialog" aria-modal="true" aria-label="Hugo Reinhold portrait" className="relative bg-white rounded p-4" onClick={event=>event.stopPropagation()}><button type="button" autoFocus aria-label="Close portrait" onClick={()=>setPortraitOpen(false)} className="absolute right-3 top-3 bg-white p-1 rounded cursor-pointer"><X/></button><img src={portrait} alt="Hugo Reinhold" className="max-h-[80vh] object-contain"/></div></div>}
 </div></article></CompactRecordingPage>;
}
