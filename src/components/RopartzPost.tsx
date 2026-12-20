import {ScoreSnippetTrigger} from './ScoreSnippetTrigger';
import React from 'react';
import {RopartzManorLink} from './RopartzManorLink';
import {ArchiveAudioPlayer} from './ArchiveAudioPlayer';

import {CompactRecordingPage} from './CompactRecordingPage';

export function RopartzPost({onBack}:{onBack:()=>void}) {

  return <CompactRecordingPage><article id="ropartz-post" className="w-full bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6 lg:px-8">

        <h1 className="font-serif text-3xl mb-4">Guy Ropartz (1864–1955)</h1>
        <div className="font-serif text-lg sm:text-xl leading-relaxed">
          <p>Guy Ropartz (1864–1955) was a French composer and conductor. His musical style was influenced by Claude Debussy and César Franck. However, he self-identified as a Celtic Breton. Whilst in Paris he studied at the conservatoire and privately with Franck. He was told at conservatoire that he must discontinue his lessons with Franck, but Ropartz told them he would drop out of the conservatoire instead! After consideration, he was allowed to continue his lessons with Franck. Ropartz moved to Nancy in 1894. From 1919 to 1929 Ropartz was the director of the Academy of Strasbourg. He retired in 1929 and withdrew to his <RopartzManorLink/> in Lanloup, Brittany where he died in 1955.</p>
        </div>
<ArchiveAudioPlayer title="Guy Ropartz - Carnaval (1889)" src="https://archive.org/download/ropartz-carnaval/Ropartz%20Carnaval.mp3" showBack/>
        <section data-work-about={0} className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl"><h3 className="text-3xl font-semibold">Carnaval (1889)</h3><p className="text-[#89651f]">Single movement · Assez vite</p><h4 className="font-semibold">Work notes</h4><p>The 1889 score calls this short orchestral piece an <em>impromptu symphonique</em> and dedicates it to the Breton writer Louis Tiercelin. Ropartz also worked with Tiercelin on <em>Pêcheur d’Islande</em>.</p><p>The opening score excerpt shows the bassoons and horns entering together in quick notes under a sustained flute trill. The large orchestra includes tuba and percussion, but the opening builds from small groups of instruments.</p>
        <ScoreSnippetTrigger
          src={import.meta.env.BASE_URL+'assets/ropartz-carnaval-score.webp'}
          alt="Opening of Guy Ropartz’s Carnaval orchestral score, marked Assez vite"
          modalTitle="Carnaval (1889)"
          modalSubtitle="Opening of the orchestral score"
        /></section><ArchiveAudioPlayer title="Guy Ropartz - À Marie endormie (1911)" src="https://archive.org/download/ropartz-a-marie-endormie/Ropartz%20A%20Marie%20endormie.mp3" showBack/>
<section data-work-about={1} className="space-y-4 font-serif text-lg leading-relaxed sm:text-xl"><h2>À Marie endormie (1911)</h2><p>À Marie endormie — To Marie Asleep — is an esquisse symphonique, or symphonic sketch, dated 1911 in the supplied score. It was inspired by a poem by the Breton writer Auguste Brizeux.</p><p>The opening is marked Lent. A solo flute melody unfolds over muted horns and strings, with harp adding colour. The following page introduces bassoon and expressive cor anglais writing above a quiet string accompaniment. The orchestra includes paired flutes, oboe, cor anglais, clarinets, bassoons, four horns, trumpets, trombones, timpani, harp and strings.</p><p className="text-sm">Work details: <a href="https://imslp.org/wiki/A_Marie_endormie_(Ropartz,_Guy)" target="_blank" rel="noreferrer">IMSLP catalogue</a> and the supplied score.</p><ScoreSnippetTrigger src={import.meta.env.BASE_URL+'assets/aistudio/ropartz-marie-score.webp'} alt="Opening two score pages of À Marie endormie" modalTitle="À Marie endormie (1911)" modalSubtitle="Opening score pages"/></section>
</article></CompactRecordingPage>;
}
