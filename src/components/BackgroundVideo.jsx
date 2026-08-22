import { useState } from 'react';

/* ----------------------------------------------------------------------
   Video de fundo em caminho relativo. Sem base64, sem import no bundle.
   Se o arquivo nao carregar, mostra um aviso discreto em vez de um
   bloco preto sem explicacao.
   ---------------------------------------------------------------------- */
export default function BackgroundVideo({ slot, src, poster }) {
  const [falhou, setFalhou] = useState(false);

  return (
    <>
      <video
        className="bg-video"
        data-video={slot}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={poster || undefined}
        onError={() => setFalhou(true)}
        onLoadedData={() => setFalhou(false)}
      >
        <source src={src} type="video/mp4" />
      </video>

      {falhou && (
        <div className="media-empty">
          <span>{src} &middot; não encontrado</span>
        </div>
      )}
    </>
  );
}
