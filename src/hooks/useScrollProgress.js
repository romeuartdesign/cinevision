import { useEffect, useState } from 'react';

/* Percentual de rolagem da pagina, para a barra de progresso. */
export default function useScrollProgress() {
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const total = h.scrollHeight - h.clientHeight;
      setProgresso(total > 0 ? (h.scrollTop / total) * 100 : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return progresso;
}
