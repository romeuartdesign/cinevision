import Section from './Section';
import { FECHAMENTO } from '../data/content';

export default function Fechamento() {
  return (
    <Section className="closing theme-dark">
      <h2>
        {FECHAMENTO.titulo}
        <em>{FECHAMENTO.destaque}</em>
      </h2>
    </Section>
  );
}
