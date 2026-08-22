import Section from './Section';
import SceneTag from './SceneTag';
import { PACOTES } from '../data/content';

export default function Pacotes() {
  return (
    <Section id="pacotes" className="wrap tight theme-dark">
      <div className="pricing-head">
        <SceneTag centralizado>{PACOTES.tag}</SceneTag>
        <h2>{PACOTES.titulo}</h2>
      </div>

      <div className="pricing-grid">
        {PACOTES.planos.map((plano) => (
          <div
            key={plano.nome}
            className={`price-card${plano.destaque ? ' featured' : ''}`}
          >
            {plano.selo && <div className="tag">{plano.selo}</div>}
            <h3>{plano.nome}</h3>
            <div className="price">{plano.preco}</div>
            <ul>
              {plano.itens.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="price-note">{PACOTES.nota}</div>
    </Section>
  );
}
