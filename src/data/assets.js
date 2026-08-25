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
    src: `${base}/videos/Video_tela_inicial/video-tela-inicial.mp4`,
    poster: '',
  },
  impacto: {
    src: `${base}/videos/Video_scroll_03/video-scroll-03.mp4`,
    poster: '',
  },
  drone: {
    src: `${base}/videos/Video_scroll_07/video-scroll-07.mp4`,
    poster: '',
  },

  /* Prontos em disco, ainda nao ligados a nenhuma secao do layout. */
  sobre: { src: `${base}/videos/sobre.mp4`, poster: '' },
  eventos01: { src: `${base}/videos/eventos-01.mp4`, poster: '' },
  eventos02: { src: `${base}/videos/eventos-02.mp4`, poster: '' },
  reservaPraia: { src: `${base}/videos/reserva-praia.mp4`, poster: '' },
};

/* Slots de fotografia — reservados, ainda nao conectados as secoes. */
export const IMAGES = {
  sobre: `${base}/images/Imagem_scroll_2_(marcos)/foto-marcos-02.png`,
  casais: `${base}/images/Imagem_scroll_4_(noivos)/foto-casal-noivado.jpg`,
  casamentos: [
    `${base}/images/Imagem_scroll_5_(casamento)/foto casal casamento.jpg`,
    `${base}/images/Imagem_scroll_5_(casamento)/foto cerimônia 02.png`,
    `${base}/images/Imagem_scroll_5_(casamento)/foto cerimônia 03.png`,
  ],
  eventos: [
    `${base}/images/Imagem_scroll_8/foto mulher vestido vermelho 01.jpg`,
    `${base}/images/Imagem_scroll_8/foto mulher vestido vermelho 02.jpg`,
    `${base}/images/Imagem_scroll_8/foto mulher vestido vermelho 03.jpg`,
  ],
  galeria: [],
};
