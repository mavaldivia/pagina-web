import { gsap } from 'gsap';

// Valores de docs/motion.md. Si cambia uno, se cambia acá (y en global.css si es el de página).
export const motion = {
  figure: { duration: 1.0, ease: 'power4.out' },
  ui: { duration: 0.4, ease: 'power3.out', offset: 12 },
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
