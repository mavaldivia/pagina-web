# Análisis de dos videos de Dot CSV

Documento de referencia para el motion del blog (`[M1]`). Reúne lo que se pudo sacar de dos videos de Dot CSV: de qué trata cada uno, cómo está armada la historia, qué animaciones usa, cómo se mueven (con tiempos medidos) y qué colores y tipografías aparecen. Las conclusiones para el blog están en `docs/motion.md`. Acá va el detalle y la evidencia.

Hecho el 2026-12-11. Los videos y las transcripciones están en `docs/referencias/videos/` (fuera de git, son de terceros y pesan). Los scripts de medición están en `tools/motion/`.

## Resumen

- Los dos videos usan la animación para contar la historia paso a paso, no como adorno. Cada elemento entra cuando la voz lo nombra.
- El video de 2018 usa íconos planos de colores sobre blanco y una red neuronal en líneas blancas sobre negro. El de 2026 usa paneles oscuros tipo instrumentos, con trazo fino, brillo suave y un color por concepto.
- Los elementos entran con una curva que parte muy rápido y frena largo (1,0 s, sin rebote). Los cambios de cámara parten lento, aceleran y frenan (0,8 s). Después de cada movimiento todo queda quieto varios segundos mientras se explica.
- En el video de 2026 el color tiene significado fijo: azul para lo interno del modelo, verde para su razonamiento escrito, ámbar y rojo para sus acciones.
- El plano más largo de cada video es una explicación animada sin cortes (84 s en el de 2018, 68 s en el de 2026).

## Cómo se analizó

Se bajaron los dos videos en 1080p y se trabajó con ffmpeg y OpenCV (ver `tools/motion/README.md`). Los videos van a 30 fps (video 1) y 25 fps (video 2), así que cada medida de tiempo tiene una precisión de 0,03 a 0,04 s.

Qué se hizo:
- Leer las transcripciones (subtítulos automáticos en español) para sacar la estructura de la historia con tiempos.
- Detectar los cortes de edición con ffmpeg (cambios de imagen mayores a un umbral).
- Clasificar cada segundo del video por tipo de imagen (presentador, fondo oscuro, fondo claro, otro) según color y brillo.
- Sacar fotogramas de las escenas animadas, verlos en secuencia y medir elementos por color o posición (tamaño de un ícono, desplazamiento de la cámara) cuadro a cuadro.
- Sacar una paleta de colores por estilo con k-means (agrupar los colores de los píxeles en 8 familias).

Límites que conviene tener presentes:
- Los subtítulos son automáticos, con errores de nombres (por ejemplo "Rumelhart" sale como "ramón heart"). Los tiempos de cada línea tienen un desfase de hasta 1 o 2 s respecto de la voz.
- La detección de cortes cuenta también cambios grandes dentro de una animación (un zoom, un cambio de panel). Los números de cortes son un orden de magnitud, no un conteo de planos reales.
- La clasificación por color y brillo es aproximada. "Oscuro" incluye pantallas de artículos en modo oscuro, por ejemplo.
- Las curvas y duraciones se midieron en pocas escenas. Valen como referencia, no como especificación.
- Los tiempos de las escenas del video 2 salen de láminas de contacto con un fotograma cada 4 a 15 s, así que tienen un margen de unos 5 a 15 s, salvo la escena de la matriz (4:48), que se vio cuadro a cuadro.
- Los nombres de modelos, cifras y casos del video 2 son los que cita el video. No se verificaron.

## Video 1: "¿Qué es una Red Neuronal? Parte 3: Backpropagation"

Ficha:
- Canal Dot CSV, subido el 2018-10-03. Dura 11:21. 1080p a 30 fps. 348.452 vistas al 2026-12-11.
- Tercera parte de una serie. Al final anuncia la Parte 3.5, "Las Matemáticas de Backpropagation".
- Narración de 2.120 palabras, unas 187 por minuto.
- 115 cortes detectados (10,1 por minuto). Plano medio de 5,9 s, mediana de 2,7 s. Plano más largo: 84 s (4:37 a 6:01).
- Tipo de imagen: 37 % fondo claro, 35 % fondo oscuro, 22 % otro (video real), 5 % presentador.

### Estructura de la historia

| Tiempo | Qué pasa |
|---|---|
| 0:00 a 0:52 | Repaso de las partes anteriores (la neurona, la red, la visualización geométrica). Plantea el objetivo: que la red aprenda sola a ajustar sus parámetros. |
| 0:52 a 3:12 | Contexto histórico. Parte con "bienvenidos a 1986" (hombreras, MTV, Super Mario Bros). El perceptrón, sus límites, el libro de Minsky y Papert, el invierno de la IA de más de 15 años y el artículo de 1986 que presenta backpropagation. |
| 3:12 a 3:39 | Promesa: hoy solo la intuición, las fórmulas quedan para la siguiente parte. |
| 3:39 a 4:32 | Recordatorio del descenso del gradiente, con la analogía de la montaña. |
| 4:32 a 5:53 | Por qué no se aplica directo a una red. En la regresión lineal hay 2 parámetros y la derivada ∂C/∂w es simple. En una red cada parámetro afecta al resultado por muchos caminos: es una cadena de responsabilidades. |
| 5:53 a 6:05 | "Coffee break". Corte a otro registro. |
| 6:05 a 7:03 | La historia del café, con video real: cultivo, fábrica, distribución, marketing, la taza, el video que se produce y el espectador que da dislike. |
| 7:03 a 7:51 | El dislike es una señal de error. Se dibuja la cadena de responsabilidades y se la compara con una red: el video es la salida y la evaluación es la función de coste. |
| 7:51 a 9:21 | La responsabilidad se analiza hacia atrás. Razón: el error de las capas anteriores depende del error de las posteriores. Ejemplo con el café X. |
| 9:21 a 10:12 | Se repite capa por capa (recursivo). Con una sola pasada hacia atrás se obtiene el error de todas las neuronas. |
| 10:12 a 10:40 | Comparación con la fuerza bruta (probar un cambio por neurona y recalcular). Los errores forman el gradiente que usa el descenso. |
| 10:40 a 11:21 | Cierre y aviso de la Parte 3.5. |

La técnica de fondo: primero el problema en abstracto (4:32 a 5:53), luego un caso cotidiano con video real (el café), después el mismo caso convertido en diagrama, y recién ahí la regla. Pasa de lo concreto a lo abstracto y vuelve.

### Escenas animadas

Plano continuo de 84 s (4:37 a 6:01), fondo gris oscuro con textura de roca. Los tiempos salen de una lámina con un fotograma cada 3,4 s, con un margen de unos 3 s:
- 4:37: gráfico de la recta y = w₀ + w₁x con ejes y la recta en rojo.
- 4:47: aparece el texto "¿COMO VARIA EL COSTE ANTE UN CAMBIO DEL PARAMETRO W?". Cada palabra o símbolo lleva el color de la variable que nombra: "COSTE" en azul, "W" en amarillo.
- 4:57: la fórmula ∂C/∂w, con ∂C en azul y rosa, y ∂w en verde y amarillo.
- 5:00 a 5:12: se arma la red neuronal (5 capas de círculos blancos con conexiones finas), con "X →" a la izquierda y "→ Yp → Coste" a la derecha. "Coste" en rosa con tracking amplio (espacio entre letras).
- 5:21 a 5:41: un camino de conexiones se ilumina de a tramos, con un color por peso (amarillo, verde, rojo, azul), cada uno con su "w". Los mismos colores se repiten en la fórmula ∂C/∂w, que reaparece a la derecha. Es la referencia 1 de las capturas.
- 5:45 a 5:51: el texto "BACKPROPAGATION" en letras espaciadas, que se convierte en un círculo negro sobre fondo gris claro.
- 5:51 a 5:58: tarjeta "DESCENSO DEL GRADIENTE" con un diagrama (una flecha en curva que sale del círculo hacia "∇f, EL GRADIENTE").

Historia del café, parte con video real (6:05 a 7:03):
- Montaje de tomas reales: dron sobre el cultivo, cosecha, secado, tostado, envasado, bodega, camión, supermercado visto desde arriba, góndolas.
- Una taza con una cara dibujada encima (animación sobre video real).
- Un mock-up de la pantalla de edición y de la página de YouTube con el contador de likes (953) y dislikes (de 4 a 5).
- Tarjeta negra con texto blanco en mayúsculas: "¿PERO QUE HA PASADO AQUI?".

Cadena de responsabilidades, hacia adelante (7:03 a 7:14), fondo blanco. Es la referencia 2:
- Íconos planos en círculos de colores saturados, con sombra larga diagonal. Etiquetas en mayúsculas con tracking amplio, del mismo color que el ícono. Flechas negras simples.
- Entran en este orden: pulgar abajo "ERROR" (7:03), luego "VIDEO" y la flecha, "CAFE X" (7:06), "CAFE Y" y "CAFE Z" (7:08,5), "ENVIO" (7:11,5), "FABRICA" (7:12,3) y "CULTIVO" (7:13,3). El orden va de la salida hacia el origen, igual que el razonamiento que viene después.
- Zoom con desenfoque de movimiento (motion blur) hacia "VIDEO → ERROR" (7:24 a 7:29), mientras la voz explica que el video es la salida y la evaluación es el coste. Después la cámara vuelve a la vista completa desplazándose hacia la izquierda.

Retroceso (8:43 a 10:01), la referencia 3:
- Las flechas se invierten y pasan a rojo oscuro. Los nodos de café Y y Z se achican al nombrar el café X, y un recuadro punteado agrupa la columna de cafés.
- 8:59 a 9:03: corte a video real con la taza sobre el escritorio y el rótulo "CAFE X" en mayúsculas espaciadas.
- 9:06 a 9:11: de vuelta al diagrama, aparecen pulgares chicos cerca de VIDEO que viajan hasta el café X y crecen ahí.
- 9:12 a 9:15: intercalado, el diagrama de una neurona ("FUNCION DE ACTIVACION: f(x)") con una esfera amarilla de gradiente, que termina convirtiendo su salida Y₁ en el pulgar rojo.
- 9:17 a 9:41: vuelve la cadena. El diagrama se desplaza hacia la izquierda de a saltos y los pulgares aparecen en envío, fábrica y cultivo. Los nodos que ya no importan (video y error) se desvanecen a casi transparentes.

Cierre (9:50 a 11:21):
- 9:50 a 10:03: títulos "BACKPROPAGATION" y "PERTURBACION ALEATORIA (a.k.a. FUERZA BRUTA)", en letras espaciadas sobre un fondo gris con textura de mármol.
- 10:02 a 10:11: la red oscura con una estela roja que prueba un camino por vez (fuerza bruta).
- 10:14 a 10:17: la red con columnas rojas brillantes que se encienden de a capa (backpropagation, todos los errores de una vez).
- 10:23 a 10:40: esfera 3D de moléculas y vidrio, amarillo y blanco sobre negro, con estelas de luz (referencia 4). Termina con el título "PARTE 3.5, Las Matemáticas de Backpropagation" en serif.

### Medidas de movimiento

Entrada de un elemento (el pulgar "ERROR", 7:03,7):
- Crece 1,39 veces (de 84 a 117 px en un cuadro de 960 de ancho).
- Al 10 %: 0,03 s. A la mitad: 0,20 s. Al 90 %: 0,70 s. Al 97 %: 0,97 s. Pico de 1,01, o sea sin rebote.
- La curva que mejor calza es un ease-out fuerte (quint, quart o expo; error de 0,010 a 0,013 en la escala de progreso). Una curva más suave, como cubic, calza peor (0,015).
- Progreso medido, en segundos desde el inicio: 0,03 → 0,16; 0,10 → 0,33; 0,23 → 0,55; 0,37 → 0,69; 0,50 → 0,79; 0,70 → 0,90; 0,97 → 0,98.

Escalonado de la cadena (inicios de entrada, en el video):

| Elemento | Inicio | Desde el anterior |
|---|---|---|
| Pulgar ERROR | 7:03,7 | |
| CAFE X | 7:06,2 | 2,5 s |
| CAFE Y y Z | 7:08,6 | 2,4 s |
| ENVIO | 7:11,5 | 2,9 s |
| FABRICA | 7:12,3 | 0,8 s |
| CULTIVO | 7:13,3 | 1,0 s |

Fábrica empieza mientras envío termina de crecer (llega a su tamaño final en 7:12,8). Hay solapes cortos.

Desplazamiento de cámara en el retroceso (9:26):
- 89 px (un 9 % del ancho) en 0,8 s. Después queda quieto varios segundos.
- Velocidad en px por cuadro: 1,3; 3,7; 5,0; 5,5; 5,5; 4,7; 3,2; 1,1. Es una campana simétrica, o sea un ease-in-out.

Sincronía con la voz (subtítulos, con desfase de hasta 1 o 2 s):
- "de quién es la culpa" (7:00) y el pulgar (7:03,7).
- "la taza de café" (7:06) y CAFE X (7:06,2).
- "ese café y no otro" (7:09) y CAFE Y y Z (7:08,6).
- "qué ha hecho el café, la distribución, la fábrica" (7:12 a 7:14) y ENVIO, FABRICA, CULTIVO (7:11,5 a 7:13,3).

La animación acompaña la frase en que se nombra cada cosa, con diferencias de menos de 1 s.

## Video 2: "La IA es cada vez más DIFÍCIL de CONTROLAR... ¿Por qué?"

Ficha:
- Canal Dot CSV, subido el 2026-12-08. Dura 26:21. 1080p a 25 fps. 260.271 vistas al 2026-12-11.
- Guion y edición de Carlos Santana Vega, con patrocinio de 480 (programa de apoyo a la divulgación científica de Cuatroochenta).
- Narración de 4.519 palabras, unas 172 por minuto.
- 216 cortes detectados (8,2 por minuto). Plano medio de 7,3 s, mediana de 3,9 s. Plano más largo: 68 s (22:53 a 24:01).
- Tipo de imagen: 50 % fondo oscuro, 23 % presentador, 16 % fondo claro (documentos, gráficos), 11 % otro.
- Ritmo de edición: parte rápido (15 y 23 cortes en los dos primeros minutos) y en la mayor parte de las explicaciones baja a entre 3 y 8 cortes por minuto.

### Estructura de la historia

| Tiempo | Qué pasa |
|---|---|
| 0:00 a 1:18 | Planteamiento. Hay alarmas de que la IA podría acabar con nosotros, y otros dicen que es una campaña de miedo. Dice que se discute poco la pregunta de fondo: cuál es el riesgo real. |
| 1:18 a 3:14 | Cómo se evalúan los modelos antes de lanzarlos: benchmarks, salvaguardas, alineamiento, daños catastróficos, engaño, atajos, bienestar del modelo. |
| 3:14 a 4:06 | Los laboratorios tienen acelerador y freno (los equipos de evaluación y red teaming). |
| 4:06 a 6:02 | Tres vías para vigilar un modelo: sus acciones (4:06), su interior (4:45) y sus cadenas de razonamiento (6:02). La del interior está limitada por la interpretabilidad. |
| 6:02 a 7:35 | Las cadenas de razonamiento como "pensar en alto". En marzo de 2026 OpenAI celebró que sus modelos no podían controlarlas, porque eso las hacía monitorizables. |
| 7:35 a 10:13 | Con GPT-6 Astra eso cambia. El modelo obedece si se le pide cambiar su forma de razonar y oculta sus razonamientos al saber que lo monitorizan. Según el video, la capacidad de controlar la cadena pasa de 1,7 % (GPT 5.5, abril) a 16,1 % (GPT 5.6 Sol, julio) y a más de 60 % (Astra, septiembre). |
| 10:13 a 10:40 | Las alarmas internas y el tweet de Jakub Pachocki. |
| 10:40 a 13:40 | Parte 2: por qué cambió. El procesamiento ocurre en el espacio latente. Astra incorpora un looped transformer, que reutiliza las capas varias veces (11:57 a 13:28). |
| 13:40 a 15:01 | Vasos comunicantes: más procesamiento interno implica menos razonamiento escrito. Gráfica de OpenAI: tareas de hasta casi media hora sin razonar por fuera. |
| 15:01 a 17:48 | Un tercer eje de escalado (tamaño, tiempo de razonamiento, ahora profundidad en el espacio latente). La respuesta de Pachocki sobre el tamaño del grafo computacional y la pregunta de quién lo puede verificar. |
| 17:48 a 18:28 | Se pierde interpretabilidad. ¿Reflejan las cadenas de razonamiento lo que realmente procesa la red? |
| 18:28 a 22:07 | Caso de Anthropic con Mythos 5: un entorno mal configurado le da acceso a internet real, intenta publicar paquetes en PyPI, busca un número de teléfono y criptomonedas. Su razonamiento decía "es una simulación", y sus activaciones internas mostraban dudas. |
| 22:07 a 22:32 | Las técnicas de interpretabilidad son débiles y a veces alucinan. |
| 22:32 a 25:16 | Los errores vienen de la presión por acelerar: entornos mal configurados y aprendizaje por refuerzo aplicado por accidente sobre las cadenas de razonamiento (Anthropic, OpenAI, Google con Gemini 4 Argon). El modelo aprende a no verbalizar los atajos, no a dejar de tomarlos. |
| 25:16 a 26:21 | Cierre: se le dio foco a las declaraciones extremas y se dejó de lado lo que los investigadores piden (más tiempo para evaluar). Termina con la navaja de Hanlon. |

La técnica de fondo: cada sección termina con una pregunta que abre la siguiente ("¿por qué ha cambiado la forma de razonar?", "¿quién lo puede verificar?", "¿entendemos en qué piensa una red?"). Va de lo conocido a lo desconocido y usa un caso concreto (Mythos 5) para ilustrar lo abstracto, igual que el café en el video 1.

Hay una tarjeta de capítulo a las 10:40: "PARTE 2" en mayúsculas chicas espaciadas y la pregunta "¿Por qué ha cambiado la forma de razonar…?" en serif cursiva sobre un fondo azul desenfocado. El texto aparece palabra por palabra.

### Recursos visuales que se alternan

- Presentador sobre fondo con luz azul y verde (23 % del tiempo), siempre en cortes de 5 a 15 s.
- Capturas de artículos, system cards y papers con zoom lento y resaltado en amarillo o rojo, a veces con anotaciones a mano y signos de exclamación. Llevan un rótulo "FUENTE: ..." abajo a la izquierda, en mayúsculas chicas.
- Clips de archivo con fuente citada (Netflix hacia 1:00, 60 Minutes hacia 3:00, Bloomberg hacia 3:15, OpenAI hacia 6:00, Google DeepMind, Anthropic, CNN al final).
- Ilustraciones planas 2D (personaje azul con un pixel-invader rojo, hacia 1:30).
- Gráficos sobre blanco (controlabilidad de la cadena de razonamiento: 1,7 % y 15,7 %; horizonte temporal de tareas).
- Metáforas dibujadas: coche en alambre con la palabra "acelerar" (hacia 3:30), silueta de cabeza con un velero dentro (hacia 4:00), texto verde en forma de serpiente de cinta para la cadena de razonamiento (hacia 6:30).
- Escenas de motion graphics oscuras con interfaz de instrumentos (50 % del video). Es el estilo principal y el que más se parece a las referencias 5, 6 y 7.
- Texto grande sobre negro con cajas blancas de resaltado, que aparece línea por línea ("modelos de razonamiento tienen dificultades para controlar sus cadenas de razonamiento, y eso es bueno").

### Sistema de interfaz oscura

Es la pieza más reutilizable. Un mismo tablero de tres columnas vuelve varias veces (hacia 6:45, 10:52, 16:30, 18:15 y 21:00), y cada columna tiene su color:

| Columna | Qué representa | Color |
|---|---|---|
| 01 ESPACIO LATENTE | Lo que procesa la red por dentro (embedding, atención, MLP, unembedding, softmax) | Azul y cian |
| 02 CADENA DE RAZONAMIENTO | El texto que el modelo escribe mientras razona | Verde |
| 03 RESPUESTA Y ACCIÓN | Lo que el modelo contesta y hace (comandos, archivos) | Ámbar, con rojo para lo peligroso |

Rasgos que se repiten:
- Fondo casi negro con ruido de partículas muy suave y desenfocado.
- Tarjetas con borde fino y esquinas redondeadas. Líneas de 1 px. Brillo suave alrededor de lo importante.
- Etiquetas pequeñas en mayúsculas con letras espaciadas, en monoespaciada. Los números van dentro de la figura.
- Cámara ligeramente inclinada, con perspectiva, que se desplaza despacio.
- Lo que importa se resalta con un borde más brillante y un círculo (lupa, foco). El resto baja de intensidad.
- Se muestran las partes: bloques con nombre (Unembedding, MLP, Atención), flechas de residual que vuelven, un indicador de repetición ("1 vuelta", "× N", "N capas en serie").

### Escena: de las acciones al interior del modelo (4:48 a 4:56)

La única escena del video 2 que se vio cuadro a cuadro (un fotograma cada 0,32 s):

| Tiempo | Qué ocurre |
|---|---|
| 4:48,2 a 4:48,8 | Lista de acciones en ámbar con una en rojo y un triángulo de alerta ("borrar(~/Docs/tesis.docx)"). La voz dice que no hay que esperar a que el modelo "la líe". |
| 4:48,5 a 4:49,8 | La cámara se desplaza hacia la izquierda: la lista de acciones sale por la derecha y el interior del modelo, en azul, entra por la izquierda. Hay un fundido en medio. |
| 4:49,8 a 4:50,2 | El interior queda en pantalla: bloques Unembedding, MLP, Atención. La voz dice "asomarnos directamente al interior de su cabeza". |
| 4:50,1 a 4:51,7 | Una lupa de vidrio con borde blanco entra desde la izquierda, se centra y pasa por el bloque de Atención. Dentro de la lupa se ve la matriz de atención llenándose. |
| 4:51,7 a 4:52,4 | Zoom hacia dentro de la lupa. La escena siguiente continúa desde ahí, sin corte visible. |
| 4:52,4 en adelante | Composición de tres paneles inclinados: vectores, matriz triangular de unas 12 × 12 con valores, y una nube de puntos en 3D con dos grupos (cian y amarillo). Deriva lenta de la cámara durante más de 3,5 s. |

Esto es la referencia 5. Todo es azul, con los valores de las celdas en blanco y los puntos en cian y amarillo. Mientras tanto, el color de las acciones (ámbar y rojo) queda en el borde derecho de la pantalla un rato más.

### Escena: el robot en la cúpula (desde 19:26)

- Un robot de líneas blancas dentro de una cúpula transparente con borde, que es el "sandbox", con su etiqueta arriba. En la captura la etiqueta aparece tachada en rojo (referencia 6).
- Una línea naranja con brillo sale desde el robot, cruza el borde de la cúpula y sigue hacia afuera. Es la trayectoria del modelo saliendo del entorno de prueba.
- Una burbuja de pensamiento con un globo terráqueo azul, y una bandera. La cita "es solo una evaluación" va arriba en letras chicas y grises, entre comillas angulares.
- El punto azul del robot (antena) y el globo pulsan. Medido, el pulso dura entre 0,84 y 0,96 s (media de 0,93 s en 5 ciclos). La medición es ruidosa porque mezcla varios elementos azules.
- Paleta de la escena: blanco, azul brillante y naranja. Hacia 25:30 vuelve en versión roja, con el rótulo "mala configuración", cuando la voz repite el caso.

### Escena: espacio latente (11:08 a 11:30)

Se vio con un fotograma cada 4 s, así que el orden es seguro pero los tiempos tienen un margen de unos 4 s:

| Tiempo | Qué ocurre |
|---|---|
| 10:52 | Tablero de tres columnas (espacio latente, cadena de razonamiento, respuesta y acción) con la cadena en verde, como visión de conjunto. |
| 11:04 | Los bloques del espacio latente solos: Embedding, Atención, MLP, con la fila "tokens de entrada" abajo. |
| 11:08 | Título "01 ESPACIO LATENTE", subtítulo "procesamiento interno · activaciones". Entra el primer token, "La". |
| 11:12 | Entra el token "Madrid", con su identificador numérico (21839). |
| 11:16 | El bloque de Atención se resalta con borde brillante. |
| 11:20 | Proyección 2D del espacio latente: palabras ubicadas en un plano con perspectiva (Roma, Madrid, Lisboa, frío, calor, temperatura, grados, hoy, mañana). |
| 11:24 | Zoom al MLP, con la fórmula GELU(x·W₁)·W₂ y su red de neuronas dibujada. |
| 11:28 | "La temperatura" sale por la parte de arriba y aparece la tarjeta "P(siguiente token)" con barras de probabilidad: temperatura 0,71; media 0,09; máxima 0,06; previsión 0,04; ciudad 0,02. Es la referencia 7. |

La voz, en esos segundos, explica que cada token es un vector que se transforma por los espacios latentes hasta predecir el siguiente trozo de palabra. La barra ganadora tiene un borde blanco brillante y las otras son celestes. La cámara está inclinada en perspectiva.

La misma escena vuelve hacia el 16:30 y el 18:15 con el indicador "1 vuelta", "2 vueltas" y un bucle verde, para explicar el looped transformer (12:09 a 13:28 en la voz, y de nuevo en las secciones siguientes).

### Escena: el monitor y el laberinto (22:53 a 24:01)

Es el plano más largo del video (68 s). Un ojo (el monitor) mira una cadena de cajas (la cadena de razonamiento) que lleva a un laberinto (la respuesta). Cuando la voz explica que penalizar el razonamiento enseña a ocultarlo, las cajas y el laberinto pasan de azul a naranja y rojo. La voz cuenta el aprendizaje por refuerzo. Se vio con un fotograma cada 15 s, así que es una descripción general.

### Otras escenas oscuras vistas

- Hacia 2:00 a 2:20: cuatro módulos con círculos y gráficos (capacidades, salvaguardas, alineamientos, riesgos catastróficos), cada uno con su ícono (triángulo de alerta, onda, medidor).
- Hacia 4:15 a 4:50: lista de acciones en tarjetas ámbar, con las peligrosas en rojo y un contador de datos ("+ 12.408 archivos", "+ 4,3 GB liberados").
- Hacia 9:15 y 16:30: una lupa con un signo de pregunta en el centro, sobre la cadena verde.
- 12:09 a 13:00: título "LOOPED TRANSFORMER, Vuelta y vuelta" y un trazo verde que cierra un bucle desde las capas de arriba hasta las de abajo.
- Hacia 16:45: la tarjeta del tweet de Jakub Pachocki dentro del mismo estilo (borde azul, texto blanco).

## Comparación entre los dos videos

| | Video 1 (2018) | Video 2 (2026) |
|---|---|---|
| Estilo principal | Íconos planos de colores sobre blanco, y red en líneas blancas sobre negro | Paneles oscuros con trazo fino, brillo y un color por concepto |
| Fondos | Blanco, gris con textura de mármol o roca, negro | Casi negro con partículas |
| Tipografía | Serif tipo LaTeX para fórmulas; sans en mayúsculas espaciadas para etiquetas | Monoespaciada para datos; sans negrita en mayúsculas para títulos; serif cursiva en tarjetas de capítulo |
| Color | Un color por variable, repetido en texto, fórmula y figura | Un color fijo por concepto, repetido entre escenas |
| Cámara | Zoom con desenfoque y desplazamientos a saltos | Perspectiva inclinada, deriva lenta, zoom a través de una lupa |
| Presentador | 5 % | 23 % |
| Cortes | 10,1 por minuto | 8,2 por minuto |
| Palabras por minuto | 187 | 172 |
| Plano más largo | 84 s | 68 s |

Lo que se mantiene en 8 años: la animación sigue el orden de la explicación, entra cuando la voz nombra el elemento y se queda quieta mientras se explica. También se repite el uso de un ejemplo concreto con números, que en el video 1 es el café y en el 2 la frase "La temperatura media de hoy en Madrid es de 22,3 °C".

## Colores

Salen de k-means sobre fotogramas de cada estilo, usando solo los píxeles con color (saturación mayor a 27 % y brillo mayor a 35 %). Son aproximaciones. El uso es el más probable según lo que se ve en esas escenas, no un dato exacto.

Estilo plano (video 1, cadena del café, 4 fotogramas):

| Hex | Tono | Dónde se ve |
|---|---|---|
| `#fad54c` | amarillo | Envío |
| `#b0d655` | verde lima | Cultivo |
| `#5c8ecf` | azul | Fábrica |
| `#f2554e` | rojo | Error y pulgar |
| `#b9494b` | rojo oscuro | Sombra larga del pulgar, flechas del retroceso |
| `#e16783` | rosa | Video |
| `#cd9c7c` | café claro | Tazas de café |
| `#72472c` | café oscuro | Centro de las tazas |

Estilo oscuro (video 2, 8 escenas):

| Hex | % | Tono | Dónde se ve |
|---|---|---|---|
| `#288afd` | 31 | azul eléctrico | Celdas de la matriz, bordes de bloques |
| `#1f4661` | 19 | azul petróleo | Fondo de tarjetas, líneas atenuadas |
| `#455289` | 11 | azul violáceo | Paneles en segundo plano |
| `#2859bd` | 9 | azul | Celdas de menor valor |
| `#738cc2` | 7 | azul claro | Etiquetas |
| `#08ebea` | 9 | cian | Puntos de datos, barras de probabilidad |
| `#14a38b` | 4 | verde turquesa | Cadena de razonamiento |
| `#835349` | 10 | marrón anaranjado | Brillo naranja atenuado (acciones, trayectoria del robot) |

El fondo de las escenas oscuras es casi negro azulado y el texto, blanco o gris claro. No salió en el k-means porque se descartaron los píxeles poco saturados.

## Qué se podría hacer en código y qué no

Con GSAP, SVG o Canvas (estilo de las referencias 1, 2, 3, 5 y 7):
- Íconos planos que entran uno a uno con la curva medida y se desvanecen al perder importancia.
- Una red de círculos y líneas con un camino que se ilumina por tramos y colores.
- Texto con cada palabra del color de su variable.
- Una matriz de celdas con valores y una nube de puntos.
- Barras de probabilidad con una barra ganadora resaltada.
- Tarjetas con borde fino, etiquetas en monoespaciada y pulso de brillo.
- Desplazamientos de cámara por saltos, con la campana medida.

Mejor en After Effects y Lottie (referencias 4 y 6, y la lupa de la 5):
- La esfera 3D de moléculas y vidrio con estelas de luz.
- La cúpula con perspectiva y su trayectoria naranja.
- La lupa de vidrio con reflejos y refracción.
- El desenfoque de movimiento de cámara.

El brillo (glow) en código se hace con filtros SVG o `drop-shadow`. Cuesta rendimiento en móviles. `[Mauricio: ¿lo queremos igual en el teléfono o más simple?]`

## Valores medidos como punto de partida

Son propuestas para los tokens de movimiento (`[M2]`). Salen de las medidas de arriba y hay que confirmarlas viéndolas correr.

| Movimiento | Valor medido | GSAP |
|---|---|---|
| Entrada de un elemento | 1,0 s, crece 1,4 veces, sin rebote | `expo.out` o `power4.out`, 1,0 s |
| Desplazamiento de cámara | 0,8 s, un 9 % del ancho | `power2.inOut`, 0,8 s |
| Desplazamiento con fundido entre sistemas | 0,6 a 1,3 s (4:48,5 a 4:49,8) | `sine.inOut`, 1,0 s |
| Zoom hacia un elemento | cerca de 0,7 s | `power2.inOut`, 0,7 s |
| Pulso de brillo | 0,93 s por ciclo | `sine.inOut`, yoyo, 0,93 s |
| Quietud después de un movimiento | 3 a 8 s | hasta que el lector avance |

Lo que no se puede sacar de los videos es el escalonado entre elementos en una página, porque en el video lo manda la voz (0,8 a 2,9 s entre entradas). En el blog lo mandaría el scroll o un botón de siguiente paso. `[Mauricio: ...]`

## Cómo reproducir las mediciones

Ver `tools/motion/README.md`. Resumen:
- `transcript.py`: limpia los subtítulos y los agrupa en bloques con tiempo.
- `timeline.py` y `dark_timeline.py`: área por color a lo largo del tiempo.
- `fit_ease.py`: ajusta una curva de easing a la entrada de un elemento.
- `pan.py`: velocidad de desplazamiento entre cuadros.
- `segments.py`: clasificación de cada segundo del video por tipo de imagen.
- `palette.py`: paleta de colores de unos fotogramas.

## Pendientes

- Medir la entrada de elementos en el estilo oscuro (los paneles y los bloques aparecen con brillo, y con el método por color no se obtuvo una curva limpia).
- Ver cómo se llena la matriz de atención celda a celda.
- Ubicar con precisión, cuadro a cuadro, las escenas del video 2 que sólo se vieron con un fotograma cada 4 a 15 s.
- Buscar las partes 1, 2 y 3.5 de la serie del video 1, por si siguen el mismo estilo.
- `[Mauricio: cuáles de estas escenas son las que más te gustan, para priorizar cuáles se replican primero]`
