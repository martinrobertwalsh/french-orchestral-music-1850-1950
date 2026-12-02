import React,{useState} from 'react';
import {CardsCarousel,CarouselCard} from './CardsCarousel';
const CastillonPost=React.lazy(()=>import('./CastillonPost').then(module=>({default:module.CastillonPost})));
const CompactSamplePost=React.lazy(()=>import('./CompactSamplePost').then(module=>({default:module.CompactSamplePost})));
export const TO_FOLLOW_ARTICLES:CarouselCard[]=[
{id:'lacombe',name:'Paul Lacombe',dates:'1837–1927',image:import.meta.env.BASE_URL+'assets/lacombe-portrait.webp',quote:'',notableWork:'Ouverture symphonique',category:'to-follow',tags:[]},
{id:'castillon',name:'Alexis de Castillon',dates:'1838–1873',image:import.meta.env.BASE_URL+'assets/castillon.webp',quote:'',notableWork:'Airs de Danse',category:'to-follow',tags:[]},
];
export function ToFollowTab(){const [selected,setSelected]=useState<string|null>(null);const back=()=>{setSelected(null);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});};if(selected==='lacombe')return <CompactSamplePost name="Paul Lacombe" dates="1837–1927" work="Ouverture symphonique" videoId="wInLyYiJC_k" onBack={back}/>;if(selected==='castillon')return <CastillonPost onBack={back}/>;return <section className="w-full min-w-0"><CardsCarousel alphaIndexTitle="Sample Composers (A–Z)" cards={TO_FOLLOW_ARTICLES} centerControls showAlphaIndex onSelectCard={id=>{setSelected(id);window.scrollTo({top:document.getElementById('site-hero')?.offsetHeight??0,behavior:'smooth'});}}/></section>;}