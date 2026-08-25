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
import Contato from './components/Contato';
import Rodape from './components/Rodape';

import { CENAS } from './data/content';
import { IMAGES } from './data/assets';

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
      <CardScene {...cena('casais')} imagem={IMAGES.casais} />
      <CardScene {...cena('casamentos')} imagens={IMAGES.casamentos} />
      <Pacotes />
      <Drone />
      <CardScene {...cena('eventos')} imagens={IMAGES.eventos} />
      <Contato />
      <Rodape />
    </>
  );
}
