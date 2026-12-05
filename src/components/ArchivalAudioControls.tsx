import React,{useEffect,useState} from 'react';
import {Pause,Play} from 'lucide-react';

const time=(seconds:number)=>`${Math.floor(seconds/60)}:${Math.floor(seconds%60).toString().padStart(2,'0')}`;

/** Event-driven controls for the existing audio element and playback controller. */
export function ArchivalAudioControls({audioRef,onPlay}:{audioRef:React.RefObject<HTMLAudioElement|null>;onPlay:()=>void}){
 const [state,setState]=useState({playing:false,current:0,duration:0});
 useEffect(()=>{
  const audio=audioRef.current;if(!audio)return;
  const update=()=>setState({playing:!audio.paused&&!audio.ended,current:Number.isFinite(audio.currentTime)?audio.currentTime:0,duration:Number.isFinite(audio.duration)?audio.duration:0});
  const events=['play','pause','ended','timeupdate','loadedmetadata','durationchange','emptied'];
  events.forEach(event=>audio.addEventListener(event,update));update();
  return()=>events.forEach(event=>audio.removeEventListener(event,update));
 },[audioRef]);
 return <div className="archival-custom-controls">
  <button type="button" className="archival-play-toggle" aria-label={state.playing?'Pause audio':'Play audio'} onClick={()=>{const audio=audioRef.current;if(audio&&!audio.paused)audio.pause();else onPlay();}}>
   {state.playing?<Pause aria-hidden="true"/>:<Play aria-hidden="true"/>}
  </button>
  <input type="range" className="archival-progress" aria-label="Seek audio" aria-valuetext={`${time(state.current)} of ${time(state.duration)}`} min={0} max={state.duration||1} step={.1} value={Math.min(state.current,state.duration||0)} disabled={!state.duration} style={{'--audio-progress':`${state.duration?state.current/state.duration*100:0}%`} as React.CSSProperties} onChange={event=>{if(audioRef.current&&state.duration)audioRef.current.currentTime=Number(event.target.value);}}/>
  <span className="archival-time">{time(state.current)} / {time(state.duration)}</span>
 </div>;
}
