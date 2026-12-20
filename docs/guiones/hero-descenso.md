# Guion del hero: descenso de gradiente

Método de `docs/motion.md`, paso 2. Código en `src/components/HeroDescent.astro` y `src/lib/hero-descent.ts`.

**Idea en una frase**: aprender es ir bajando en pasos cada vez más cortos hasta quedar casi quieto en el mínimo.

**Caso**: f(x) = x², tasa 0,25, parto en x = 4. Cada paso es x − 0,25 · 2x, o sea la mitad del anterior.

| Paso | x | f(x) |
| ---- | ---- | ------ |
| 0 | 4 | 16 |
| 1 | 2 | 4 |
| 2 | 1 | 1 |
| 3 | 0,5 | 0,25 |
| 4 | 0,25 | 0,0625 |

**Secuencia**

1. Aparecen las etiquetas de las esquinas ("f(x) = x²" y la tasa) y la curva se dibuja (1,0 s, `power4.out`).
2. Aparece el punto en x = 4, con su lectura "x = 4 / f(x) = 16".
3. Pausa de 0,5 s. El punto baja por la curva hasta x = 2 (0,8 s, `power2.inOut`); donde estaba queda un marcador hueco y la lectura cambia.
4. Lo mismo hasta x = 1, x = 0,5 y x = 0,25.
5. Queda quieto en x = 0,25. No hay bucle.

**Casos especiales**

- Con `prefers-reduced-motion` o sin JS se ve el cuadro final: punto en x = 0,25, cuatro marcadores y la lectura final.
- La animación parte cuando el hero entra en pantalla (en móvil queda bajo el texto).
- Las etiquetas y los números salen en el idioma de la página (coma decimal en ES, punto en EN). La curva usa `--muted` y el punto `--accent`, así que sigue el tema claro y oscuro.
