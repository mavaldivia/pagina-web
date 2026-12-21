# Lenguaje de motion del blog

Borrador v1 (2026-12-11). Sale de 7 capturas de Dot CSV en `docs/referencias/dotcsv/` (solo locales, no se versionan por ser de terceros) y de lo que dije al verlas: me gusta la esencia de todas, y lo que une a las 7 es cómo se ven las cosas. Las capturas son imágenes fijas, así que lo visual está bastante claro y el movimiento (ritmo, curvas, duraciones) salió de medir los videos. Este tema me es desconocido, así que le delegué a Claude las decisiones de movimiento y el método de creación. Parto con eso y lo ajusto cuando vea las animaciones corriendo.

## Principio

Lo que me gusta de las animaciones de Dot CSV es que te cuentan una historia en simple. Ayudan mucho a entender de qué te está hablando y acompañan bien la historia.

Lo que implica para el blog (lectura mía, por confirmar):

- La animación va al servicio de lo que el texto explica. Cada movimiento corresponde a un paso de la explicación.
- Las figuras aparecen en el orden en que se cuenta la idea, igual que en la cadena del café (2 y 3): primero el camino hacia adelante, después el retroceso.
- Lo que no ayuda a entender no se anima. Esto pesa más en las animaciones explicativas de los posts (`[M5]`) que en la portada o en la interfaz.

## Términos

- **Easing**: la curva que dice cómo acelera y frena un movimiento. Un `ease-out` parte rápido y frena suave al final.
- **Glow**: el brillo suave alrededor de un trazo o de un punto.
- **Tracking**: el espacio entre letras. "Tracking amplio" son letras bien separadas.
- **HUD**: interfaz de datos superpuesta, tipo panel de instrumentos.

## Referencias

Las nombro por la hora de la captura, porque los archivos conservan el nombre original.

1. 3.11.37 p.m.: red neuronal con la fórmula ∂C/∂w. Fondo negro, trazo blanco fino con glow, un camino resaltado con un color por peso. La fórmula va en serif tipo LaTeX, con cada símbolo de un color. "Coste" en rosa con tracking amplio.
2. 3.13.57 p.m.: cadena del café (cultivo, fábrica, envío, café, video, error) hacia adelante. Fondo blanco, íconos planos en círculos de colores saturados con sombra larga, etiquetas en mayúsculas con tracking amplio, flechas negras simples.
3. 3.14.14 p.m.: la misma cadena en retroceso (backpropagation). Los pulgares abajo crecen de a uno, las flechas se invierten en rojo oscuro y lo que ya pasó se desvanece.
4. 3.14.33 p.m.: esfera de moléculas con estelas de luz. Render 3D con vidrio y partículas, amarillo y blanco sobre negro.
5. 3.14.57 p.m.: matriz de atención. Celdas en tonos de azul con el valor dentro, brackets a los lados, fuente monoespaciada, desenfoque leve en los bordes.
6. 3.15.48 p.m.: robot de líneas dentro de la cúpula "sandbox". Trazo blanco fino, acentos naranja y azul con glow, texto monoespaciado.
7. 3.16.00 p.m.: "01 ESPACIO LATENTE". HUD inclinado en perspectiva, sans más mono, tarjetas con borde fino redondeado, barras de probabilidad en cian y azul.

Dónde está cada una (videos en `docs/referencias/videos/`, que no se suben a git):

- Video 1, `eNIqz_noix8` (Backpropagation, 11:21): la 1 (red con ∂C/∂w) entre 5:21 y 5:41, la 2 se construye entre 7:03 y 7:14, la 3 (pulgares viajando hacia atrás) está entre 9:29 y 9:41, y la 4 (esfera 3D) entre 10:23 y 10:40.
- Video 2, `Kp_RD-ceai8` (La IA es cada vez más difícil de controlar, 26:21): la 5 (matriz de atención) hacia 4:50, la 7 (espacio latente) hacia 11:28 y la 6 (robot en la cúpula) desde 19:26.

El detalle de cada escena, la estructura de la historia de los dos videos y las medidas están en `docs/referencias/analisis_dotcsv.md`.

## Lenguaje visual (lectura desde las capturas, por confirmar)

- Fondo oscuro como base. La excepción es la cadena del café (2 y 3), con fondo blanco y color plano.
- El blog tiene modo claro y oscuro, así que las figuras usan variables de color y funcionan en los dos. En oscuro, trazo fino con glow (1, 5, 6, 7). En claro, color plano sobre fondo blanco, como la cadena del café (2 y 3).
- Trazo fino y limpio, con glow suave y sin rellenos pesados (1, 5, 6, 7).
- Un color de acento por idea y el resto en blanco o gris. Los acentos que aparecen son azul, ámbar, naranja, cian y rosa coral.
- Tipografía monoespaciada para datos y etiquetas, y sans o serif para títulos. Las etiquetas van en mayúsculas con tracking amplio (1, 2, 7).
- Los números reales se muestran dentro de la figura: valores en las celdas (5), probabilidades en las barras (7).
- Las figuras se construyen por partes: se resalta un camino y lo anterior se desvanece (1 y 3).

## Movimiento

Valores iniciales (2026-12-11), decididos por Claude con mi visto bueno provisional. Los de las figuras explicativas salen de las mediciones de abajo; los de la interfaz no tienen referencia en el video y son una apuesta sobria. Desde `[M2]` (2026-12-20) viven como tokens en `src/lib/motion.ts` (el de página también en `--motion-page-duration`, en `global.css`): si cambia un valor, se cambia ahí y se anota acá.

- Entrada de una figura explicativa: 1,0 s, `power4.out`, sin rebote.
- Entrada en la interfaz (cabecera, tarjetas, listas): 0,4 s, `power3.out`, solo opacidad y un desplazamiento de 12 px.
- Revelado al scroll en listas y tarjetas (`[M3]`): la misma entrada de la interfaz, solo para lo que parte bajo la pantalla, con 0,08 s entre elementos (`motion.ui.stagger`, tope de 0,4 s en total).
- Orden: de a uno, en el orden de la explicación. En un post el ritmo lo pone el lector con el scroll, no un tiempo fijo.
- Desplazamiento de la figura o de la cámara: 0,8 s, `power2.inOut`, y después queda quieta.
- Transición de página: 0,3 s, fundido.
- Pausa entre pasos de una figura que se anima sola (hero): 0,5 s (`motion.hold`). En un post no se usa, porque el ritmo lo pone el scroll.
- Qué se anima: lo que ayuda a entender (ver Principio). En la interfaz fuera de los posts, poco: la entrada al cargar, el hover y la transición de página. Nada en bucle, salvo quizás el pulso de brillo del hero (`[M4]`).

Con `prefers-reduced-motion` activo, todo esto se reemplaza por cambios de estado sin movimiento (regla del proyecto, ver `CLAUDE.md`).

## Mediciones del video 1 (Backpropagation, `eNIqz_noix8`)

El video va a 30 fps, así que cada medida tiene una precisión de unos 0,03 s. El método: sacar los cuadros con ffmpeg, aislar cada elemento por color y medir su tamaño o su posición en cada cuadro. El progreso va de 0 (parte) a 1 (llega).

Entrada de un elemento (el ícono de pulgar abajo al inicio de la cadena, 7:03):
- Crece 1,4 veces su tamaño (84 a 117 px en un cuadro de 960 de ancho).
- Llega a la mitad a los 0,2 s, al 90 % a los 0,7 s y a lo suyo a los 1,0 s. Parte muy rápido y frena largo.
- No pasa de 1,01, o sea que no hay rebote.
- La curva que mejor calza es un `ease-out` fuerte: quint, quart o expo (error de 0,01 en la escala de progreso). En GSAP sería `power4.out` o `expo.out`, con una duración de 1,0 s.

Ritmo de la cadena del café (hacia adelante, 7:03 a 7:14):
- Los elementos entran uno a uno, a ritmo de la narración. Café X entra a los 7:06, café Y y Z a los 7:08,5 (2,4 s después), envío a los 7:11,5, fábrica a los 7:12,3 (0,8 s después) y cultivo a los 7:13,3 (1,0 s después).
- Hay solapes cortos: fábrica empieza a entrar (7:12,4) cuando envío todavía está terminando de crecer (llega a su tamaño final en 7:12,8). Los intervalos de arriba son entre inicios de entrada.

Movimiento de cámara en el retroceso (9:26):
- El diagrama se desplaza de a saltos, no de forma continua: 89 px (un 9 % del ancho) en 0,8 s, y después queda quieto varios segundos mientras la narración explica.
- La velocidad hace una campana: 1,3, 3,7, 5,0, 5,5, 5,5, 4,7, 3,2 y 1,1 px por cuadro. Es un `ease-in-out` simétrico (en GSAP, `power2.inOut` o `sine.inOut`).

Lo que se ve en los cuadros del retroceso (sin medir):
- Las flechas se invierten y pasan a rojo oscuro.
- Un recuadro punteado agrupa los nodos que se analizan juntos (la columna de cafés).
- Los nodos que ya no importan se desvanecen a casi transparentes (video y error).
- Los pulgares aparecen chicos y crecen en cada nodo, de derecha a izquierda.

Del video 2 (estilo oscuro con glow) se midió poco: el pulso de brillo del robot dura unos 0,93 s por ciclo, y en la escena de la matriz la cámara se desplaza hacia la izquierda entre 4:48,5 y 4:49,8 y luego una lupa entra, se centra y se hace zoom en 4:50 a 4:52 (detalle en `analisis_dotcsv.md`). No se midió todavía la entrada de los paneles con brillo.

Límites: las curvas salen de un solo tipo de animación (íconos planos sobre blanco). Valen como punto de partida y hay que confirmarlas viéndolas correr.

## Piezas Lottie (After Effects)

Las piezas de identidad se exportan con Bodymovin a `public/lottie/` y se montan con `<Lottie src="/lottie/x.json" label="..." ratio="ancho / alto" />` (`src/components/Lottie.astro`). Reglas de exportación: sin expresiones de After Effects, colores que se lean en claro y oscuro (el JSON los trae fijos) y `ratio` igual a la proporción de la composición, para que la página no salte al cargar. Con `prefers-reduced-motion` se muestra el cuadro final, así que ese cuadro tiene que ser un estado final que se entienda solo. La animación de prueba (`test-descent.json`, visible en `/es/lottie-test/` en `dev`) sirve de ejemplo de estructura.

## Fuera del sistema en código

La referencia 4 es un render 3D y no sale con GSAP. La guardo como inspiración para una pieza hecha en After Effects o en otra herramienta que exporte Lottie, si más adelante quiero algo así. El hero actual sí salió en código (`[M4]`).

## Método de creación

Para cada animación explicativa de un post (`[M5]`), de la idea a lo publicado. Las de interfaz usan solo los pasos 4 y 5.

1. Idea en una frase: qué paso de la explicación ayuda a entender. Si no sale en una frase, o no ayuda a entender, no se anima.
2. Guion de pasos, en texto y con números reales. Una lista numerada con qué aparece, en qué orden y qué dice el texto en ese momento. Ejemplo para el descenso de gradiente con f(x) = x² y tasa 0,25: "1. aparece la curva. 2. un punto en x = 4. 3. baja a x = 2. 4. baja a x = 1. 5. baja a x = 0,5". Cada bajada es x − 0,25 · 2x.
3. Herramienta: código con GSAP + SVG por defecto. After Effects → Lottie solo para identidad o 3D (ver `docs/decisiones.md`).
4. Boceto estático: el cuadro final de cada paso como SVG, con los colores y tipografías del sistema y un acento por idea. Acá se ve si la composición funciona, antes de mover nada.
5. Animar: una timeline de GSAP por animación, con un tramo por paso del guion y los tokens de arriba. Sin valores sueltos.
6. Revisión: la veo corriendo y comento qué paso se entiende mal o va muy rápido. Los ajustes se hacen sobre el mismo guion.
7. Chequeos antes de publicar: `prefers-reduced-motion` (estado final sin movimiento y pasos con botón), móvil, modo claro y oscuro, y peso.
8. El guion queda guardado junto a la animación. Si cambia un token, se anota acá.

Quién hace qué: yo elijo el concepto (1) y doy el visto bueno (6). Claude propone la idea, escribe el guion y el código (2 a 5) y hace los chequeos (7).

Todo lo de este archivo es provisional hasta ver la primera animación corriendo.
