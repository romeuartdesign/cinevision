import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

/* Visualizador em tela cheia para uma galeria de imagens.
   Abre no indice clicado, navega com setas (teclado/botoes) e
   com swipe no touch. Fecha com ESC, clique no fundo ou no X. */
export default function Lightbox({ imagens, indiceInicial, onClose }) {
  const [indice, setIndice] = useState(indiceInicial);
  const touchX = useRef(null);

  const anterior = useCallback(() => {
    setIndice((i) => (i - 1 + imagens.length) % imagens.length);
  }, [imagens.length]);

  const proxima = useCallback(() => {
    setIndice((i) => (i + 1) % imagens.length);
  }, [imagens.length]);

  useEffect(() => {
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const aoTeclar = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') anterior();
      if (e.key === 'ArrowRight') proxima();
    };
    window.addEventListener('keydown', aoTeclar);

    return () => {
      document.body.style.overflow = original;
      window.removeEventListener('keydown', aoTeclar);
    };
  }, [onClose, anterior, proxima]);

  const aoTocarInicio = (e) => {
    touchX.current = e.touches[0].clientX;
  };

  const aoTocarFim = (e) => {
    if (touchX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchX.current;
    if (delta > 50) anterior();
    else if (delta < -50) proxima();
    touchX.current = null;
  };

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Visualizador de imagens"
      onClick={onClose}
    >
      <button className="lightbox-close" onClick={onClose} aria-label="Fechar">
        ✕
      </button>

      {imagens.length > 1 && (
        <button
          className="lightbox-nav lightbox-prev"
          onClick={(e) => {
            e.stopPropagation();
            anterior();
          }}
          aria-label="Imagem anterior"
        >
          ‹
        </button>
      )}

      <div
        className="lightbox-stage"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={aoTocarInicio}
        onTouchEnd={aoTocarFim}
      >
        <img src={imagens[indice]} alt="" key={imagens[indice]} />
      </div>

      {imagens.length > 1 && (
        <button
          className="lightbox-nav lightbox-next"
          onClick={(e) => {
            e.stopPropagation();
            proxima();
          }}
          aria-label="Proxima imagem"
        >
          ›
        </button>
      )}

      {imagens.length > 1 && (
        <div className="lightbox-count mono">
          {indice + 1} / {imagens.length}
        </div>
      )}
    </div>,
    document.body
  );
}
