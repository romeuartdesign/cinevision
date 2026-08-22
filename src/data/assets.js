/* ======================================================================
   CINE VISION — CENTRAL DE ASSETS
   ----------------------------------------------------------------------
   Unico lugar a editar para trocar qualquer midia.

   Os arquivos vivem em  public/assets/  e sao servidos como estaticos.
   Nao ha import de video no bundle: nada vira base64, nada engorda o JS.

   Para trocar um video: substitua o arquivo em public/assets/videos/
   mantendo o nome, ou altere o caminho aqui.
   ====================================================================== */

const base = '/assets';

export const VIDEOS = {
  hero: {
    src: `${base}/videos/hero.mp4`,
    poster: `${base}/images/poster-hero.jpg`,
  },
  impacto: {
    src: `${base}/videos/impacto.mp4`,
    poster: `${base}/images/poster-impacto.jpg`,
  },
  drone: {
    src: `${base}/videos/drone.mp4`,
    poster: `${base}/images/poster-drone.jpg`,
  },

  /* Prontos em disco, ainda nao ligados a nenhuma secao do layout. */
  sobre: { src: `${base}/videos/sobre.mp4`, poster: '' },
  eventos01: { src: `${base}/videos/eventos-01.mp4`, poster: '' },
  eventos02: { src: `${base}/videos/eventos-02.mp4`, poster: '' },
  reservaPraia: { src: `${base}/videos/reserva-praia.mp4`, poster: '' },
};

/* Slots de fotografia — reservados, ainda nao conectados as secoes. */
export const IMAGES = {
  sobre: [],
  casais: [],
  casamentos: [],
  eventos: [],
  galeria: [],
};
