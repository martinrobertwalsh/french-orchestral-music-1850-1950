import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';
import React from 'react';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ReadOnPopup} from './ReadOnPopup';
import {useArchiveWorkPlayer} from '../utils/useArchiveWorkPlayer';

export function RopartzPost({onBack}:{onBack:()=>void}) {
  const player = useArchiveWorkPlayer();
  return <article id="ropartz-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto">
      <ArchiveAudioPlayer title="Carnaval (1889)" src="https://archive.org/download/ropartz-carnaval/Ropartz%20Carnaval.mp3" audioRef={player.audioRef} id="ropartz-carnaval-audio-player" showBack/>
      <ReadOnPopup id="ropartz">
        <h1 className="font-serif text-3xl mb-4">Guy Ropartz (1864–1955)</h1>
        <div className="font-serif text-lg sm:text-xl leading-relaxed">
          <p>Guy Ropartz (1864–1955) was a French composer and conductor. His musical style was influenced by Claude Debussy and César Franck. However, he self-identified as a Celtic Breton.</p>
        </div>
        <p data-work-about={0} className="font-serif text-lg sm:text-xl">Listen to a complete audio realisation of <strong className="audio-work-reference">Carnaval</strong> (1889).</p>
        <ScoreSnippetTrigger
          src={import.meta.env.BASE_URL+'assets/ropartz-carnaval-score.png'}
          alt="Opening of Guy Ropartz’s Carnaval orchestral score, marked Assez vite"
          modalTitle="Carnaval (1889)"
          modalSubtitle="Opening of the orchestral score"
        />
      </ReadOnPopup>
    </div>
  </article>;
}
