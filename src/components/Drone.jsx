import BackgroundVideo from './BackgroundVideo';
import { VIDEOS } from '../data/assets';
import { DRONE } from '../data/content';

export default function Drone() {
  return (
    <section id="drone" className="drone-feature">
      <BackgroundVideo slot="drone" src={VIDEOS.drone.src} poster={VIDEOS.drone.poster} />

      <div className="drone-content">
        <h2>{DRONE.titulo}</h2>
        <div className="drone-info">
          <div className="price-tag">{DRONE.preco}</div>
          <p>{DRONE.texto}</p>
          <div className="drone-badges">
            {DRONE.badges.map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
