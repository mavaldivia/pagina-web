import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Valores de docs/motion.md. Si cambia uno, se cambia acá (y en global.css si es el de página).
export const motion = {
  figure: { duration: 1.0, ease: 'power4.out' },
  ui: { duration: 0.4, ease: 'power3.out', offset: 12, stagger: 0.08 },
  shift: { duration: 0.8, ease: 'power2.inOut' },
  page: { duration: 0.3 },
  // Pausa entre pasos de una figura que se anima sola (hero). En los posts el ritmo lo pone el scroll.
  hold: 0.5,
} as const;

const mm = gsap.matchMedia();

// Entrada de la interfaz: opacidad y 12 px de desplazamiento. Con reduced-motion no corre nada.
export function playEntrance() {
  mm.revert();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.fromTo(
      '[data-reveal]',
      { opacity: 0, y: motion.ui.offset },
      {
        opacity: 1,
        y: 0,
        duration: motion.ui.duration,
        ease: motion.ui.ease,
      },
    );
  });
}

const scrollMm = gsap.matchMedia();

// Listas y tarjetas que parten bajo la pantalla entran al llegar con el scroll. Lo que ya se ve no se
// toca (lo cubre la entrada de la página), y se oculta desde acá para que sin JS no quede nada escondido.
export function playScrollReveal() {
  scrollMm.revert();
  scrollMm.add('(prefers-reduced-motion: no-preference)', () => {
    const items = gsap.utils
      .toArray<HTMLElement>('[data-scroll-reveal]')
      .filter((item) => item.getBoundingClientRect().top > window.innerHeight);
    if (items.length === 0) return;

    gsap.set(items, { opacity: 0, y: motion.ui.offset });
    ScrollTrigger.batch(items, {
      start: 'top 95%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          opacity: 1,
          y: 0,
          duration: motion.ui.duration,
          ease: motion.ui.ease,
          // Con un salto largo entran muchos juntos: el escalonado total se topa en 5 pasos.
          stagger: {
            amount: Math.min(batch.length - 1, 5) * motion.ui.stagger,
          },
        });
      },
    });
  });
}

export function stopScrollReveal() {
  scrollMm.revert();
}
