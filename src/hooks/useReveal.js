import { useEffect, useRef, useState } from 'react';

/* Substitui o IntersectionObserver global do prototipo.
   Cada secao observa a si mesma e desliga o observer apos revelar. */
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
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, visivel];
}
