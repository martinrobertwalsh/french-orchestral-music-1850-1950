import React,{useEffect,useRef} from 'react';

/** Analyse the same media element used by the native playback controls. */
export function AudioVisualizer({audioRef}:{audioRef:React.RefObject<HTMLAudioElement|null>}){
 const canvasRef=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const audio=audioRef.current,canvas=canvasRef.current;if(!audio||!canvas)return;
  const paint=canvas.getContext('2d');if(!paint)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let context:AudioContext|undefined,analyser:AnalyserNode|undefined,source:MediaElementAudioSourceNode|undefined;
  let values:Uint8Array<ArrayBuffer>|undefined,frame=0,disposed=false;
  const draw=(active=false)=>{
   const width=canvas.clientWidth,height=canvas.clientHeight,ratio=Math.min(devicePixelRatio||1,2);
   if(canvas.width!==Math.round(width*ratio)||canvas.height!==Math.round(height*ratio)){canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);}
   paint.setTransform(ratio,0,0,ratio,0,0);paint.clearRect(0,0,width,height);
   if(active&&analyser&&values)analyser.getByteFrequencyData(values);
   const count=48,spacing=width/count,barWidth=Math.max(1,Math.min(3,spacing*.4));
   for(let i=0;i<count;i++){
    const begin=Math.floor(Math.pow(512,i/count)),end=Math.max(begin+1,Math.floor(Math.pow(512,(i+1)/count)));
    let level=0;if(active&&values){for(let bin=begin;bin<end;bin++)level+=values[bin]??0;level/=end-begin;}
    const barHeight=active?Math.max(1,level/255*(height-4)):1;
    paint.fillStyle=active?'#a67c37':'#c4ae81';paint.fillRect(i*spacing+(spacing-barWidth)/2,(height-barHeight)/2,barWidth,barHeight);
   }
  };
  const stop=()=>{cancelAnimationFrame(frame);frame=0;draw();};
  const tick=()=>{if(disposed||audio.paused||audio.ended||reduced.matches){stop();return;}draw(true);frame=requestAnimationFrame(tick);};
  const start=()=>{
   if(reduced.matches||!window.AudioContext)return;
   try{
    if(!context){context=new AudioContext();analyser=context.createAnalyser();analyser.fftSize=1024;analyser.smoothingTimeConstant=.82;values=new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));source=context.createMediaElementSource(audio);source.connect(analyser);analyser.connect(context.destination);}
    void context.resume().then(()=>{if(!disposed&&!frame&&!audio.paused)tick();}).catch(()=>{stop();});
   }catch{stop();}
  };
  const resize=new ResizeObserver(()=>draw(!audio.paused&&!!analyser&&!reduced.matches));resize.observe(canvas);
  audio.addEventListener('play',start);audio.addEventListener('playing',start);
  audio.addEventListener('pause',stop);audio.addEventListener('ended',stop);audio.addEventListener('emptied',stop);
  const motion=()=>{if(reduced.matches)stop();else if(!audio.paused)start();};reduced.addEventListener('change',motion);
  draw();if(!audio.paused)start();
  return()=>{disposed=true;cancelAnimationFrame(frame);resize.disconnect();audio.removeEventListener('play',start);audio.removeEventListener('playing',start);audio.removeEventListener('pause',stop);audio.removeEventListener('ended',stop);audio.removeEventListener('emptied',stop);reduced.removeEventListener('change',motion);source?.disconnect();analyser?.disconnect();void context?.close().catch(()=>{});};
 },[audioRef]);
 return <div className="audio-visualizer" role="img" aria-label="Audio frequency visualiser — animates during playback"><canvas ref={canvasRef} aria-hidden="true"/></div>;
}
