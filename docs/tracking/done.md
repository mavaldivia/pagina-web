## Done

Ítems completados, organizados por sección.

### Fundamentos

- [x] **[F1] Repo y control de versiones** (2026-12-11): `git init` en la rama `main`, `.gitignore`, `README.md` y repo público `mavaldivia/pagina-web` en GitHub creado con `gh`, con el primer push hecho.
- [x] **[F2] Scaffolding Astro + Tailwind + TypeScript** (2026-12-11): proyecto Astro 7 (plantilla `minimal`, TypeScript `strict`) en la raíz del repo, con Tailwind v4 por `@tailwindcss/vite`, ESLint y Prettier. `dev`, `build`, `lint` y `format:check` verificados; sección Comandos de `CLAUDE.md` completa. Decisión en `docs/decisiones.md`; queda anotada la vulnerabilidad moderada de `svgo` (dependencia de Astro).
- [x] **[F4] Content collections** (2026-12-11): colecciones `posts` y `books` con Zod en `src/content.config.ts`, 5 categorías fijas en `src/lib/categories.ts` (confirmadas por Mauricio) y un ejemplo de cada una en `src/content/` (con marcadores `[Mauricio: ...]`, se reemplazan en `[C5]` y `[C3]`). `astro sync`, `build`, `lint` y `format:check` verificados, y una categoría inválida falla la validación. Decisión en `docs/decisiones.md`.

- [x] **[F5] Layout base y tema** (2026-12-11): `BaseLayout`, cabecera, pie y botón de tema en `src/layouts/` y `src/components/`; tokens de color, tipografía y ancho en `src/styles/global.css`. Inter + JetBrains Mono autoalojadas, neutros con acento azul, y modo claro/oscuro según el sistema con botón para cambiarlo. Aprobado por Mauricio viendo el render en los dos modos. Enlaces de categorías, selector de idioma y nombre del blog son provisorios (`[F3]`, `[C2]`, `[D2]`); `index.astro` es una muestra que reemplaza `[C1]`. Decisión en `docs/decisiones.md`.
- [x] **[F3] Esquema de i18n ES/EN** (2026-12-11): rutas `/es/` y `/en/` con el i18n de Astro (`/` redirige a `/es/`), portada en `src/pages/[lang]/`, textos de interfaz en `src/i18n/ui.ts` (incluye los nombres de las categorías), selector de idioma en la cabecera y vínculo entre un post y su traducción por nombre de archivo (`es/x.md` ↔ `en/x.md`, helpers en `src/i18n/posts.ts`). Se quitó el campo `lang` del schema de `posts` porque el idioma sale de la carpeta. Verificado con `build`, `lint` y `format:check`, y con posts temporales (ya borrados) que prueban el selector con y sin traducción. Decisión en `docs/decisiones.md`.

### Contenido

- [x] **[C1] Portada y "Sobre mí"** (2026-12-12): portada con presentación breve, últimos 3 posts del idioma (`LatestPosts.astro`, con estado vacío hasta que haya posts publicados) y enlaces a LinkedIn y GitHub (`src/lib/links.ts`); "Sobre mí" en `/{lang}/about/` con enlace en la cabecera. Textos en `src/i18n/ui.ts`: primer borrador de Claude desde `perfil.md` y `voz_y_estilo.md`, corregido por Mauricio ("UC" en vez de "PUC", sin "en edX"). El trabajo actual aparece como rol genérico, sin nombrar la empresa. `build`, `lint` y `format:check` verificados, y los últimos posts probados con un post temporal ya borrado. Decisión en `docs/decisiones.md`. Pendiente menor: confirmar que el URL de LinkedIn (sacado de sus postulaciones) sea el correcto, y decidir si se nombra Sodimac tras revisar su política de comunicación.

### Deploy

- [x] **[D1] Deploy en Vercel** (2026-12-12): proyecto `pagina-web` importado desde `mavaldivia/pagina-web` por Mauricio, con `main` como producción en `pagina-web-nine-ivory.vercel.app` (URL provisoria hasta `[D2]`). Framework Astro con los valores por defecto, salida estática sin adaptador, Node 26.x. Verificadas en producción las 4 páginas (`/es/`, `/en/` y los dos "Sobre mí") y el redirect de `/`. Previews por rama probados con una rama temporal (`test/preview-vercel`, ya borrada): un push con commit nuevo genera su deploy Preview aparte de producción. Decisión en `docs/decisiones.md`.
- [x] **[D3] Analítica liviana** (2026-12-16): Vercel Analytics (`@vercel/analytics`, componente `<Analytics />` en `BaseLayout.astro`), sin cookies. Verificado en producción: el componente sale en `/es/`, `/_vercel/insights/script.js` responde 200 y Mauricio confirmó que las visitas aparecen en la pestaña Analytics del proyecto. Decisión en `docs/decisiones.md`.
- [x] **[D2] Nombre del blog (parte del ítem)** (2026-12-20): "Ni Tan Programador", puesto por Mauricio como nombre por ahora. Aplicado en la cabecera (`Header.astro`) y como título por defecto (`BaseLayout.astro`). El dominio propio sigue pendiente en `todos.md`. Decisión en `docs/decisiones.md`.

### Motion

- [x] **[M1] Referencias de animación** (2026-12-11): 7 capturas de Dot CSV, análisis de 2 videos (`docs/referencias/analisis_dotcsv.md`, scripts en `tools/motion/`) y lenguaje de motion en `docs/motion.md`. Las decisiones de movimiento y el método de creación (8 pasos) los fijó Claude por delegación de Mauricio; son provisionales hasta ver una animación corriendo.
- [x] **[M2] Sistema de motion base** (2026-12-20): `gsap` instalado y tokens de `docs/motion.md` en `src/lib/motion.ts` (el de página también como `--motion-page-duration` en `global.css`). Cambio de página con `<ClientRouter />` y fundido de 0,3 s; entrada de la interfaz con GSAP sobre `[data-reveal]` (hoy `<main>`). `prefers-reduced-motion` resuelto por código (sin GSAP, sin contenido oculto, transiciones CSS anuladas), sin probarlo en el navegador. Para que el router no rompa nada, el tema pasa a la página nueva en `astro:before-swap` y el botón de tema usa un listener en `document`. Verificado en `preview`: navegación sin recarga, tema conservado, entrada de ~0,4 s y sin errores en consola; `build`, `lint` y `format:check` pasan. Queda por ver a ojo cómo se combinan fundido y entrada. Decisión en `docs/decisiones.md`.

### Transversal

- [x] **Definición de arquitectura y archivos de contexto del proyecto** (2026-12-11): stack Astro + Tailwind + TypeScript, bilingüe ES/EN, categorías fijas + tags, dirección visual minimalista con motion mixto (After Effects→Lottie y GSAP en código), deploy en Vercel. Creados `CLAUDE.md`, `docs/decisiones.md`, `docs/tracking/todos.md` y `docs/tracking/done.md`.
- [x] **Perfil de voz transversal v1** (2026-12-11): `_contexto_global/voz_y_estilo.md`, armado desde sus prompts, las preferencias de `documentar_latex` y el copy de LinkedIn, y cargado en todas las sesiones desde `instrucciones_globales.md`. Falta calibrarlo con textos suyos (`[T2]`).
- [x] **[T1] Política de publicación sobre Sodimac** (2026-12-11): criterio de Mauricio, los posts explican metodologías y nunca llevan datos ni información real. Escrito en `CLAUDE.md` (Convenciones) y se aplica al revisar borradores.
