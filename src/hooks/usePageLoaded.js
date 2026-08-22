import { useEffect, useState } from 'react';

/* Reproduz o body.loaded do prototipo: abre o letterbox e dispara
   a entrada escalonada do Hero pouco depois do load. */
export default function usePageLoaded(delay = 300) {
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    let timer;
    const marcar = () => { timer = setTimeout(() => setCarregado(true), delay); };

    if (document.readyState === 'complete') marcar();
    else window.addEventListener('load', marcar);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', marcar);
    };
  }, [delay]);

  useEffect(() => {
    document.body.classList.toggle('loaded', carregado);
  }, [carregado]);

  return carregado;
}
