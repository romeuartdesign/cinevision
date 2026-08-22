import { Fragment } from 'react';
import Section from './Section';
import SceneTag from './SceneTag';

/* Title card reutilizavel — Casais, Casamentos e Eventos & Ensaios. */
export default function CardScene({ tag, frame, titulo, quote, tema }) {
  return (
    <Section className={`card-scene ${tema}`}>
      <SceneTag>{tag}</SceneTag>
      <div className="frame-count mono">{frame}</div>

      <h2>
        {titulo.map((linha, i) => (
          <Fragment key={linha}>
            {linha}
            {i < titulo.length - 1 && <br />}
          </Fragment>
        ))}
      </h2>

      <div className="quote">{quote}</div>
    </Section>
  );
}
