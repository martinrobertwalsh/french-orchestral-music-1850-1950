const LacombePost=React.lazy(()=>import('./LacombePost').then(module=>({default:module.LacombePost})));
import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const RopartzPost=React.lazy(()=>import('./RopartzPost').then(module=>({default:module.RopartzPost})));
export const ARCHIVE_ARTICLES:CarouselCard[]=[{id:'lacombe-symphony-2',name:'Paul Lacombe',dates:'1837–1927',image:import.meta.env.BASE_URL+'assets/lacombe-portrait.webp',quote:'',notableWork:'Symphony No. 2 (1878–1881)',category:'archive',tags:['Paul Lacombe','Symphony No. 2']},{id:'ropartz',name:'Guy Ropartz',dates:'1864–1955',image:import.meta.env.BASE_URL+'assets/ropartz.webp',quote:'',notableWork:'Carnaval (1889) · À Marie endormie (1911)',category:'archive',tags:[]}];
export function ArchiveTab(){
 const [selected,setSelected]=useState<string|null>(null);
 const back=()=>{setSelected(null);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});};
 if(selected==='lacombe-symphony-2')return <LacombePost onBack={back}/>;
 if(selected==='ropartz')return <RopartzPost onBack={back}/>;
 return <section className="w-full min-w-0"><CardsCarousel cards={ARCHIVE_ARTICLES} centerControls showAlphaIndex onSelectCard={id=>{setSelected(id);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;
}
