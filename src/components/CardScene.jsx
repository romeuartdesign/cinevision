import { Fragment, useState } from 'react';
import Section from './Section';
import SceneTag from './SceneTag';
import Lightbox from './Lightbox';

/* Title card reutilizavel — Casais, Casamentos e Eventos & Ensaios.
   `imagem` e opcional: quando presente, o card vira uma grade de duas
   colunas (texto a esquerda, foto a direita); no mobile a foto desce
   para baixo do texto.
   `imagens` e opcional (array): quando presente, exibe uma galeria de
   fotos alinhadas lado a lado abaixo do texto; no mobile empilha em
   coluna unica. Sem nenhuma das duas, mantem o layout centralizado. */
export default function CardScene({ tag, frame, titulo, quote, texto, tema, imagem, imagens }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const conteudoTexto = (
    <div className="card-scene-text">
      <h2>
        {titulo.map((linha, i) => (
          <Fragment key={linha}>
            {linha}
            {i < titulo.length - 1 && <br />}
          </Fragment>
        ))}
      </h2>

      <div className="quote">{quote}</div>

      {texto && <p className="card-scene-extra">{texto}</p>}
    </div>
  );

  const galeria = imagens && imagens.length > 0 && (
    <div className="card-scene-gallery">
      {imagens.map((src, i) => (
        <button
          type="button"
          className="card-scene-gallery-item"
          key={src}
          onClick={() => setLightboxIndex(i)}
          aria-label={`Ampliar foto ${i + 1} de ${imagens.length}`}
        >
          <img src={src} alt="" loading="lazy" />
        </button>
      ))}
    </div>
  );

  return (
    <Section className={`card-scene ${tema}`}>
      <SceneTag>{tag}</SceneTag>
      <div className="frame-count mono">{frame}</div>

      {imagem ? (
        <div className="card-scene-grid">
          {conteudoTexto}
          <div className="card-scene-photo">
            <img src={imagem} alt="" />
          </div>
        </div>
      ) : (
        <>
          {conteudoTexto}
          {galeria}
        </>
      )}

      {imagens && lightboxIndex !== null && (
        <Lightbox
          imagens={imagens}
          indiceInicial={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </Section>
  );
}
