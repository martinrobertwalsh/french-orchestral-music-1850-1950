import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const CastillonPost=React.lazy(()=>import('./CastillonPost').then(module=>({default:module.CastillonPost})));
export const TO_FOLLOW_ARTICLES:CarouselCard[]=[
{id:'castillon',name:'Alexis de Castillon',dates:'1838–1873',image:import.meta.env.BASE_URL+'assets/castillon.webp',quote:'',notableWork:'Airs de Danse',category:'to-follow',tags:[]},
];
export function ToFollowTab(){const [selected,setSelected]=useState<string|null>(null);const back=()=>{setSelected(null);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});};if(selected==='castillon')return <CastillonPost onBack={back}/>;return <section className="w-full min-w-0"><CardsCarousel cards={TO_FOLLOW_ARTICLES} centerControls showAlphaIndex onSelectCard={id=>{setSelected(id);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}