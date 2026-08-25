import { useEffect, useRef, useState } from 'react';

/* Substitui o IntersectionObserver global do prototipo.
   Cada secao observa a si mesma e desliga o observer apos revelar.

   rootMargin positivo na base expande a area de deteccao para baixo:
   a secao passa a "entrar" um pouco antes de estar fisicamente visivel.
   Sem isso, secoes altas perto do fim da pagina (ex.: o ultimo card-scene,
   logo antes do Contato) podem nunca atingir o threshold de area visivel
   se nao sobrar espaco de rolagem suficiente abaixo delas — a animacao
   simplesmente nunca dispara e o conteudo so "aparece" pronto.
   (o valor precisa ser positivo — negativo faz o oposto: encolhe a area
   e exige AINDA MAIS espaco de rolagem, piorando o problema.) */
export default function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisivel(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisivel(true);
          io.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px 200px 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, visivel];
}
