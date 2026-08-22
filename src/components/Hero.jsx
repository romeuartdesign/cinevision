import { Fragment } from 'react';
import BackgroundVideo from './BackgroundVideo';
import { VIDEOS } from '../data/assets';
import { HERO } from '../data/content';

/* Entrada escalonada: as classes d1..d6 ja existem no CSS e disparam
   quando body.loaded e aplicado (ver usePageLoaded). */
export default function Hero() {
  return (
    <section className="hero">
      <BackgroundVideo slot="hero" src={VIDEOS.hero.src} poster={VIDEOS.hero.poster} />

      <div className="hero-content">
        <h1 className="hero-in d1">
          {HERO.titulo} <em>{HERO.tituloDestaque}</em>
        </h1>

        <span className="hero-portfolio hero-in d2">{HERO.portfolio}</span>

        <div className="hero-rule hero-in d3" />

        <div className="hero-services hero-in d4">
          {HERO.servicos.map((s, i) => (
            <Fragment key={s}>
              <span>{s}</span>
              {i < HERO.servicos.length - 1 && <i />}
            </Fragment>
          ))}
        </div>

        <p className="hero-tagline hero-in d5">{HERO.tagline}</p>

        <a className="hero-cta hero-in d6" href={HERO.ctaHref}>
          {HERO.cta} <span className="arrow">&rarr;</span>
        </a>
      </div>

      <a className="scroll-cue hero-in d6" href="#sobre">
        Scroll
        <span className="track" />
      </a>
    </section>
  );
}
