import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
import {RopartzPost} from './RopartzPost';
export const ARCHIVE_ARTICLES:CarouselCard[]=[{id:'ropartz',name:'Guy Ropartz',dates:'1864–1955',image:import.meta.env.BASE_URL+'assets/ropartz.webp',quote:'',notableWork:'Carnaval',category:'archive',tags:[]}];
export function ArchiveTab(){const [open,setOpen]=useState(false);if(open)return <RopartzPost onBack={()=>{setOpen(false);window.scrollTo({top:0,behavior:'smooth'});}}/>;return <section className="w-full min-w-0"><CardsCarousel cards={ARCHIVE_ARTICLES} centerControls showAlphaIndex onSelectCard={()=>{setOpen(true);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}