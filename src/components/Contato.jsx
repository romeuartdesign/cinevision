import { Fragment } from 'react';
import Section from './Section';
import SceneTag from './SceneTag';
import { CONTATO } from '../data/content';

export default function Contato() {
  return (
    <Section id="contato" className="contact theme-light">
      <SceneTag centralizado>{CONTATO.tag}</SceneTag>

      <h2>
        {CONTATO.titulo.map((linha, i) => (
          <Fragment key={linha}>
            {linha}
            {i < CONTATO.titulo.length - 1 && <br />}
          </Fragment>
        ))}
      </h2>

      <div className="contact-links">
        <div className="contact-item">
          <span className="mono">Instagram</span>
          <a href={CONTATO.instagram.href} target="_blank" rel="noopener noreferrer">
            {CONTATO.instagram.label}
          </a>
        </div>
        <div className="contact-item">
          <span className="mono">WhatsApp</span>
          <a href={CONTATO.whatsapp.href} target="_blank" rel="noopener noreferrer">
            {CONTATO.whatsapp.label}
          </a>
        </div>
      </div>

      <a
        className="whatsapp-btn"
        href={CONTATO.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {CONTATO.botao}
      </a>
    </Section>
  );
}
