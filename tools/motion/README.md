# Herramientas de medición de motion

Scripts para analizar videos de referencia (ver `docs/referencias/analisis_dotcsv.md`). Son de uso local y no forman parte del sitio.

Requieren `ffmpeg` (Homebrew) y un entorno de Python con `opencv-python-headless` y `numpy`. En esta máquina está en `~/.venvs/motion-analysis/`:

```
~/.venvs/motion-analysis/bin/python tools/motion/<script>.py ...
```

Los videos van en `docs/referencias/videos/<id>/video.mp4` (fuera de git).

## Flujo general

1. Sacar fotogramas de un tramo con ffmpeg, con nombres `f_0000.png`, `f_0001.png`, ... y a un tamaño chico:
   `ffmpeg -ss <inicio> -t <duración> -i video.mp4 -vf "fps=30,scale=960:540" -start_number 0 carpeta/f_%04d.png`
2. Correr el script que corresponda sobre la carpeta.

## Scripts

- `transcript.py <subtitulos.srt> <salida.txt> <segundos por bloque>`: limpia los subtítulos automáticos y los agrupa en bloques con tiempo.
- `timeline.py <carpeta> <t0> <paso>`: tamaño (raíz del área) por clase de color en el tiempo, para íconos planos sobre blanco. `<t0>` es el tiempo del primer cuadro y `<paso>` imprime uno de cada N cuadros. Asume 30 fps.
- `dark_timeline.py <carpeta> <t0> <fps> <umbral>`: lo mismo para escenas oscuras, con clases de color y cambio medio entre cuadros. Imprime una fila cuando alguna clase cambia en al menos `<umbral>`.
- `fit_ease.py <carpeta> <t0> <clase> <desde> <hasta>`: ajusta curvas de easing (cuad, cubic, quart, quint, expo, in-out cubic, back, lineal) a la entrada de un elemento y reporta tiempos al 10, 50, 90 y 97 %. Clases: rojo, cafe, amar, azul, verde. Asume 30 fps.
- `pan.py <carpeta> <t0> <desde> <hasta>`: desplazamiento horizontal entre cuadros (correlación de fase). Asume 30 fps y fondo claro.
- `segments.py <carpeta>`: clasifica cada segundo en presentador, oscuro, claro u otro. La carpeta debe tener un fotograma por segundo a 160 × 90.
- `palette.py <k> <imagen> [<imagen> ...]`: paleta de colores por k-means usando solo píxeles con color.

## Límites

- La precisión de tiempo es la de los cuadros del video (0,033 s a 30 fps, 0,04 s a 25 fps).
- Los rangos de color de `timeline.py`, `fit_ease.py` y `dark_timeline.py` se ajustaron a los videos analizados. En otros videos hay que revisarlos.
- La clasificación de `segments.py` es por color y brillo, así que es aproximada.
