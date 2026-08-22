import usePageLoaded from './hooks/usePageLoaded';

import Letterbox from './components/Letterbox';
import ScrollProgress from './components/ScrollProgress';
import Nav from './components/Nav';
import Hero from './components/Hero';
import Sobre from './components/Sobre';
import Impacto from './components/Impacto';
import CardScene from './components/CardScene';
import Pacotes from './components/Pacotes';
import Drone from './components/Drone';
import Fechamento from './components/Fechamento';
import Contato from './components/Contato';
import Rodape from './components/Rodape';

import { CENAS } from './data/content';

export default function App() {
  usePageLoaded();

  const cena = (id) => CENAS.find((c) => c.id === id);

  return (
    <>
      <Letterbox />
      <ScrollProgress />
      <Nav />

      {/* Ritmo visual: video -> claro -> video -> escuro -> claro -> ... */}
      <Hero />
      <Sobre />
      <Impacto />
      <CardScene {...cena('casais')} />
      <CardScene {...cena('casamentos')} />
      <Pacotes />
      <Drone />
      <CardScene {...cena('eventos')} />
      <Fechamento />
      <Contato />
      <Rodape />
    </>
  );
}
