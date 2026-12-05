import React from 'react';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ReadOnPopup} from './ReadOnPopup';
import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';
import {CarcassonnePhotoLink} from './CarcassonnePhotoLink';
import {useArchiveWorkPlayer} from '../utils/useArchiveWorkPlayer';

const movements=[{"label":"1st mov","time":0},{"label":"2nd mov","time":543.6342916666666},{"label":"3rd mov","time":892.2122708333334},{"label":"4th mov","time":1140.5845208333335}];
const movementNames=['Allegro','Adagio','Allegro vivo','Allegro con moto'];

export function LacombePost({onBack}:{onBack:()=>void}) {
 const player=useArchiveWorkPlayer();
 return <article id="lacombe-symphony-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
  <div className="max-w-4xl mx-auto">
   <header><h1>Paul Lacombe (1837–1927)</h1></header>
   <ArchiveAudioPlayer title="Symphony No. 2 (1878–1881)" src="https://archive.org/download/lacombe-symphony-no-2/Lacombe%20Symphony%20No%202.mp3" audioRef={player.audioRef} id="lacombe-symphony-2-audio-player" movements={movements} showBack/>
   <ReadOnPopup id="lacombe-symphony-2">
    <h1>Paul Lacombe (1837–1927)</h1>
    <div className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
     <p>Paul Lacombe was born in <CarcassonnePhotoLink/> in 1837 into a prosperous family connected with the cloth trade. His first piano lessons came from his mother, and he continued his musical education with the local teacher François Teysseyre. In 1866 he began sending compositions to Georges Bizet, who offered corrections and advice by correspondence.</p>
     <p>Lacombe helped found the Société nationale de musique in 1871, joining the movement to bring new French instrumental music before the public. He remained based in Carcassonne rather than settling in Paris, balancing family business interests with composition. His music nevertheless reached the Paris concert societies, and his circle included Saint-Saëns, Massenet and Chabrier. His output encompassed symphonies, other orchestral works, chamber music and many piano pieces.</p>
     <p>He died in Carcassonne in 1927. His career connects a strong attachment to the Languedoc with the wider revival of French concert music in the later nineteenth century.</p>
    </div>
    <section data-work-about={0} data-work-movements={movementNames} className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl">
     <h3 className="text-3xl font-semibold">Symphony No. 2 (1878–1881)</h3>
     <h4 className="font-semibold">Work notes</h4>
     <p><strong>Symphony No. 2</strong> belongs to the years following the establishment of the Société nationale de musique. Composed between 1878 and 1881, it received its first performance at the society on 16 May 1882. The printed score is dedicated to Lacombe’s friend Armand Raynaud.</p>
     <p>The four movements place a slow Adagio between the opening Allegro and the livelier later movements. The opening Allegro asks for the tempo to be held back slightly during the horn solo. A softly repeated cello figure supports that exposed horn entry, so the symphony begins with a small, clearly defined instrumental group. The Adagio is followed by an Allegro vivo and a finale marked Allegro con moto.</p>
     <p>The score uses paired woodwind, four horns, two trumpets, three trombones, timpani and strings. This substantial orchestral palette places the work within Lacombe’s sustained commitment to instrumental music, alongside his piano and chamber compositions.</p>
    </section>
    <ScoreSnippetTrigger src={import.meta.env.BASE_URL+'assets/lacombe-symphony-2-score.png'} alt="Paul Lacombe’s Second Symphony, fourth movement: Allegro con moto, score pages 126–127" modalTitle="Symphony No. 2 (1878–1881)" modalSubtitle="Fourth movement — Allegro con moto"/>
   </ReadOnPopup>
  </div>
 </article>;
}
