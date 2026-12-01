import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const ZellnerPost=React.lazy(()=>import('./ZellnerPost').then(module=>({default:module.ZellnerPost})));
export const ARCHIVE_ARTICLES:CarouselCard[]=[{id:'zellner',name:'Julius Zellner',dates:'1832–1900',image:import.meta.env.BASE_URL+'assets/zellner-portrait.webp',quote:'',notableWork:'Symphony in F major',category:'archive',tags:['Julius Zellner']}];
export function ArchiveTab(){const [open,setOpen]=useState(false);if(open)return <ZellnerPost onBack={()=>{setOpen(false);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/>;return <section className="w-full min-w-0"><CardsCarousel cards={ARCHIVE_ARTICLES} centerControls showAlphaIndex onSelectCard={()=>{setOpen(true);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}
