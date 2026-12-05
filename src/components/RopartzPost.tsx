import ropartzWaveform from '../data/ropartzWaveform.json';
import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';
import React from 'react';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';
import {ReadOnPopup} from './ReadOnPopup';
import {useArchiveWorkPlayer} from '../utils/useArchiveWorkPlayer';

export function RopartzPost({onBack}:{onBack:()=>void}) {
  const player = useArchiveWorkPlayer();
  return <article id="ropartz-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">
    <div className="max-w-4xl mx-auto">
      <ArchiveAudioPlayer title="Carnaval (1889)" src="https://archive.org/download/ropartz-carnaval/Ropartz%20Carnaval.mp3" audioRef={player.audioRef} id="ropartz-carnaval-audio-player" showBack visualizer visualizerPeaks={ropartzWaveform.peaks}/>
      <ReadOnPopup id="ropartz">
        <h1 className="font-serif text-3xl mb-4">Guy Ropartz (1864–1955)</h1>
        <div className="font-serif text-lg sm:text-xl leading-relaxed">
          <p>Guy Ropartz (1864–1955) was a French composer and conductor. His musical style was influenced by Claude Debussy and César Franck. However, he self-identified as a Celtic Breton.</p>
        </div>
        <section data-work-about={0} className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl"><h3 className="text-3xl font-semibold">Carnaval (1889)</h3><p className="text-[#89651f]">Single movement · Assez vite</p><h4 className="font-semibold">Work notes</h4><p>The 1889 score calls this short orchestral piece an <em>impromptu symphonique</em> and dedicates it to the Breton writer Louis Tiercelin. Ropartz also worked with Tiercelin on <em>Pêcheur d’Islande</em>.</p><p>The opening score excerpt shows the bassoons and horns entering together in quick notes under a sustained flute trill. The large orchestra includes tuba and percussion, but the opening builds from small groups of instruments.</p></section>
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
