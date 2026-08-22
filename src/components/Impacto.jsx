import BackgroundVideo from './BackgroundVideo';
import { VIDEOS } from '../data/assets';
import { IMPACTO } from '../data/content';

export default function Impacto() {
  return (
    <section className="moment">
      <BackgroundVideo
        slot="impacto"
        src={VIDEOS.impacto.src}
        poster={VIDEOS.impacto.poster}
      />
      <div className="quote-big">
        {IMPACTO.frase}
        <span>{IMPACTO.fraseDestaque}</span>
      </div>
    </section>
  );
}
