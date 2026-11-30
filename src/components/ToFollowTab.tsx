import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
import {CastillonPost} from './CastillonPost';
import {GevaertPost} from './GevaertPost';
export const TO_FOLLOW_ARTICLES:CarouselCard[]=[
{id:'castillon',name:'Alexis de Castillon',dates:'1838–1873',image:import.meta.env.BASE_URL+'assets/castillon.webp',quote:'',notableWork:'Airs de Danse',category:'to-follow',tags:[]},
{id:'gevaert',name:'François-Auguste Gevaert',dates:'1828–1908',image:import.meta.env.BASE_URL+'assets/gevaert.webp',quote:'',notableWork:'Fantasia',category:'to-follow',tags:[]}
];
export function ToFollowTab(){const [selected,setSelected]=useState<string|null>(null);const back=()=>{setSelected(null);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});};if(selected==='castillon')return <CastillonPost onBack={back}/>;if(selected==='gevaert')return <GevaertPost onBack={back}/>;return <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8"><h2 className="font-serif text-2xl text-center font-bold tracking-wide text-amber-900 border-b border-stone-200 pb-4">SAMPLES <span className="font-normal text-stone-500 text-lg sm:text-xl">– for future completion</span></h2><CardsCarousel cards={TO_FOLLOW_ARTICLES} centerControls showAlphaIndex onSelectCard={id=>{setSelected(id);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}