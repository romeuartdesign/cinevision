import { Fragment } from 'react';
import Section from './Section';
import SceneTag from './SceneTag';
import { SOBRE } from '../data/content';
import { IMAGES } from '../data/assets';

export default function Sobre() {
  return (
    <Section id="sobre" className="wrap theme-light">
      <SceneTag>{SOBRE.tag}</SceneTag>

      <div className="about">
        <div>
          <h2>
            {SOBRE.titulo.map((linha, i) => (
              <Fragment key={linha}>
                {linha}
                {i < SOBRE.titulo.length - 1 && <br />}
              </Fragment>
            ))}
          </h2>
          <p>{SOBRE.texto}</p>
        </div>

        <div className="about-right">
          <div className="about-photo-frame">
            <img className="about-photo" src={IMAGES.sobre} alt={SOBRE.tag} />
          </div>

          <div className="about-highlight">
            {SOBRE.destaque.map((linha) => (
              <Fragment key={linha}>
                {linha}
                <br />
              </Fragment>
            ))}
            <em>{SOBRE.destaqueEnfase}</em>
          </div>
        </div>
      </div>
    </Section>
  );
}
