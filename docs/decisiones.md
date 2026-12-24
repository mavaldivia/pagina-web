# Decisiones técnicas

Log de qué se eligió, por qué, y qué alternativas se descartaron.
Objetivo: que Claude no proponga en la sesión 10 lo que se descartó en la sesión 1.

---

## 2026-12-11 — Framework: Astro + Tailwind

**Elegido**: Astro + TypeScript + Tailwind, con posts en Markdown/MDX y deploy en Vercel.
**Razón**: es un sitio de contenido; Astro da carga rápida, RSS y SEO casi gratis, y permite islas React puntuales para demos interactivas.
**Descartado**: Next.js + MDX; SPA React generada con Lovable.
**Por qué se descartó**: Next.js es más pesado de lo que un blog necesita; la SPA tiene SEO débil y deja los posts atados a la UI.

## 2026-12-11 — Bilingüe ES/EN desde el inicio

**Elegido**: cada post existe en español e inglés, con selector de idioma; español es el idioma por defecto.
**Razón**: más alcance, sobre todo en ML/IA.
**Descartado**: solo español; posts sueltos en inglés sin traducción obligatoria.
**Por qué se descartó**: Mauricio prefiere la estructura bilingüe completa desde el inicio, aunque duplique el trabajo de escritura.

## 2026-12-11 — Contenido: categorías fijas + tags

**Elegido**: 5-6 categorías estables en el menú (trabajo, finanzas, ML e IA, libros, etc.) y tags libres para cruzar temas. Los libros llevan campos propios (autor, estado leyendo/leído, nota).
**Razón**: el visitante nuevo entiende de qué trata el blog y los temas se pueden cruzar.
**Descartado**: solo tags; mini-sitios por tema con diseño propio.
**Por qué se descartó**: solo tags oculta la estructura del blog; los mini-sitios cuestan demasiado diseño para una primera versión (se pueden retomar para libros más adelante).

## 2026-12-11 — Categorías fijas del blog y esquemas de contenido

**Elegido**: 5 categorías fijas, con slug en inglés: `work` (experiencia profesional), `finance` (finanzas personales), `ml-ai` (machine learning e IA), `algorithms` (algoritmos) y `books` (libros). Viven en `src/lib/categories.ts` y alimentan el enum de `posts` en `src/content.config.ts`. Colecciones `posts` (título, fecha, categoría, tags, idioma, borrador) y `books` (título, autor, estado `reading`/`read`, nota opcional de 1 a 5). Los nombres de las categorías en ES/EN salen con el i18n de `[F3]`.
**Razón**: ML e IA se pisan mucho, así que juntas cada categoría tiene más posts que mostrar; 5 queda dentro del rango fijado antes. La nota es opcional porque un libro que se está leyendo todavía no tiene.
**Descartado**: 6 categorías con ML e IA separadas; 4 categorías con una sola `tech`.
**Por qué se descartó**: separar ML de IA obliga a decidir en cuál cae cada post; `tech` queda demasiado ancha para servir de menú.
**Pendiente**: la reseña enlazada a cada libro, en `[C3]`. El vínculo entre un post y su traducción quedó resuelto en `[F3]` (ver la decisión de i18n).

---

## 2026-12-11 — i18n: rutas con prefijo en ambos idiomas y traducción por nombre de archivo

**Elegido**: i18n nativo de Astro con `/es/` y `/en/` (`prefixDefaultLocale: true`) y `/` redirigiendo a `/es/`. Textos de interfaz en `src/i18n/ui.ts` (diccionario tipado: si falta una clave en inglés, el tipo lo marca). Un post y su traducción comparten nombre de archivo (`src/content/posts/es/x.md` ↔ `src/content/posts/en/x.md`), así que el slug es el mismo en los dos idiomas y la ruta de un post es `/{lang}/posts/{slug}/`. El idioma de un post sale de la carpeta, por eso se quitó el campo `lang` del schema. Si falta la traducción, el selector lleva a la portada del otro idioma.
**Razón**: es lo más simple para un blog que parte con pocos posts, y no hay un campo extra que mantener ni que pueda quedar desalineado con la carpeta.
**Descartado**: vincular por `translationKey` en el frontmatter; mantener el campo `lang` además de la carpeta.
**Por qué se descartó**: `translationKey` permite slugs distintos por idioma (mejor SEO y lectura) pero suma un campo que validar; migrar a él después es mecánico, así que se retoma si se quieren slugs traducidos. `lang` más carpeta eran dos fuentes de verdad para el mismo dato.

---

## 2026-12-11 — Dirección visual: minimalista, original, con motion graphics

**Elegido**: sitio minimalista y original con animaciones tipo After Effects (referencia de estilo: los motion graphics de Dot CSV en YouTube e Instagram) en portada/hero, dentro de los posts, y en transiciones y scroll.
**Razón**: la identidad visual es parte del objetivo del blog.
**Descartado**: diseño editorial estático; partir de un diseño externo en Lovable o Canva.
**Por qué se descartó**: no cumple el deseo de movimiento; el diseño externo exige reescritura para encajar con Astro.

## 2026-12-11 — Tipografía y paleta: sans + mono, neutros y un acento azul

**Elegido**: Inter para títulos y texto, JetBrains Mono para etiquetas, fechas, categorías y código (en mayúsculas con tracking amplio), ambas autoalojadas con `@fontsource-variable`. Neutros para fondo, texto y líneas, y azul como acento del sitio; ámbar, naranja, cian y coral quedan como tokens para las figuras de `docs/motion.md`. Modo claro y oscuro con `data-theme` en `<html>`: parte según el sistema (oscuro si no hay preferencia) y el botón de la cabecera lo cambia y lo guarda. Tokens en `src/styles/global.css`.
**Razón**: se lee bien en posts largos con números y código, y calza con las etiquetas mono de los videos de referencia; la identidad la pone el motion, no la fuente. Mauricio la eligió "por el momento", así que se puede ajustar viendo el sitio real.
**Descartado**: serif (Newsreader) para títulos y cuerpo, con acento coral.
**Por qué se descartó**: es más distinta, pero la serif sobre fondo oscuro pide cuidar peso e interlineado y queda más lejos de las etiquetas mono de las figuras.

## 2026-12-11 — Producción de animaciones: mixto

**Elegido**: piezas de identidad (hero y similares) hechas por Mauricio en After Effects y exportadas a Lottie; animaciones explicativas de los posts escritas en código con GSAP + SVG/Canvas.
**Razón**: las piezas de identidad se benefician de la línea de tiempo visual; las explicativas deben vivir versionadas en el repo y ser editables sin After Effects.
**Descartado**: todo en código; todo en After Effects.
**Por qué se descartó**: todo en código pierde el control visual en piezas de identidad; todo en After Effects depende de licencia y tiempo de diseño por cada animación de post, y Claude no puede operar After Effects.

---

## 2026-12-11 — Postura del blog: eterno aprendiz

**Elegido**: el blog se escribe desde la postura de alguien que no es experto en nada y está siempre aprendiendo; cuenta lo que va viendo y por dónde entró a cada tema.
**Razón**: así lo define Mauricio, y calza con el objetivo de dejar por escrito lo que ve día a día.
**Descartado**: tono de autoridad o experto.
**Por qué se descartó**: no refleja cómo se ve a sí mismo y haría sonar los textos a otra persona.

---

## 2026-12-11 — La voz del blog es la de Mauricio (transversal)

**Elegido**: todo texto escrito para el blog suena a Mauricio. El perfil de voz es transversal a todos sus proyectos y a todo lo que Claude genere (informes, documentación, presentaciones, artifacts) y vive en `_contexto_global/voz_y_estilo.md`; se afina con su feedback y con muestras de textos suyos.
**Razón**: el blog es personal; si suena a IA pierde el sentido.
**Descartado**: definir un tono propio solo para este proyecto.
**Por qué se descartó**: Mauricio pidió que valga en general, para LinkedIn, documentos y cualquier otro texto.

---

## 2026-12-11 — Repositorio público

**Elegido**: un solo repo de GitHub, público, para todo el sitio (rama por defecto `main`).
**Razón**: Mauricio lo definió así; el blog es público y el código no guarda secretos.
**Descartado**: repo privado; esquema de dos repos (privado + público).
**Por qué se descartó**: el sitio no tiene nada que separar. Como es público, no se commitean secretos ni información confidencial de Sodimac (ver la decisión de política sobre Sodimac, más abajo).

---

## 2026-12-11 — Política de publicación sobre Sodimac

**Elegido**: el blog explica metodologías del trabajo, nunca datos ni información real. Los ejemplos usan números y casos ficticios o públicos. Claude revisa cada borrador con este criterio y reemplaza lo que parezca dato real.
**Razón**: Mauricio quiere contar lo que aprende en el trabajo sin exponer información de Sodimac, y el repo es público.
**Descartado**: contar datos o información real del trabajo.
**Por qué se descartó**: Mauricio fijó la regla así, metodologías sí y datos reales nunca. Es simple de aplicar y no obliga a juzgar caso a caso qué es sensible.

---

## 2026-12-11 — Movimiento: valores iniciales y método de creación delegados

**Elegido**: Mauricio delegó en Claude las decisiones de movimiento (ritmo, easing, duraciones, qué se anima) y el método de creación de animaciones. Valores y método quedan en `docs/motion.md`: entrada explicativa de 1,0 s con `power4.out` y sin rebote, entrada de interfaz de 0,4 s, transición de página en fundido de 0,3 s, y un método de 8 pasos (idea, guion con números, herramienta, boceto estático, timeline GSAP, revisión, chequeos, guion guardado).
**Razón**: el tema le es desconocido y prefiere partir con un criterio razonable y ajustarlo viendo animaciones reales.
**Descartado**: dejar `[M1]` abierto hasta que Mauricio opine sobre cada valor; animar sin guion previo.
**Por qué se descartó**: bloquearía `[M2]` sin que haya nada que juzgar todavía; animar sin guion lleva a movimientos que no corresponden a un paso de la explicación.

---

## 2026-12-11 — Scaffolding: Tailwind v4 por Vite, npm y proyecto en la raíz

**Elegido**: Astro con plantilla `minimal` y TypeScript `strict`; Tailwind v4 con el plugin `@tailwindcss/vite` (sin `tailwind.config.js`); npm como gestor; ESLint (`typescript-eslint` + `eslint-plugin-astro`) y Prettier (`prettier-plugin-astro` + `prettier-plugin-tailwindcss`); el proyecto vive en la raíz del repo, junto a `docs/` y `tools/`.
**Razón**: es el camino documentado hoy por Astro y Tailwind; menos archivos de configuración y el repo es el sitio.
**Descartado**: la integración `@astrojs/tailwind` (Tailwind v3); pnpm o yarn; proyecto en una subcarpeta.
**Por qué se descartó**: la integración vieja no sigue a Tailwind v4; no hay motivo para un gestor distinto de npm; una subcarpeta agrega un nivel sin beneficio.
**Pendiente**: `npm audit` marca una vulnerabilidad moderada en `svgo` (dependencia interna de Astro, solo en build). El arreglo propuesto baja Astro a la v5, así que no se aplica; se revisa cuando Astro actualice la dependencia.

---

## 2026-12-11 — Portada y "Sobre mí": página aparte, últimos posts con estado vacío, trabajo sin nombrar la empresa

**Elegido**: "Sobre mí" en página aparte (`/{lang}/about/`, mismo slug en los dos idiomas para que el selector de idioma funcione sin cambios) y enlace en la cabecera. La portada lleva una presentación breve, los 3 últimos posts publicados del idioma (`LatestPosts.astro`, con texto de estado vacío mientras no haya posts) y los enlaces a LinkedIn y GitHub (`src/lib/links.ts`). Los textos viven en `src/i18n/ui.ts`. El primer borrador lo escribió Claude desde `perfil.md` y `voz_y_estilo.md`; Mauricio lo revisa y corrige. El trabajo actual aparece como rol genérico ("datos, automatización e IA"), sin nombrar la empresa ni cifras.
**Razón**: la página aparte deja la portada liviana para el hero de `[M4]`. Los enlaces de los posts apuntan a `/{lang}/posts/{slug}/`, que crea `[C2]`; hoy no se ve ninguno porque el único post es un borrador. Nombrar la empresa se puede agregar después con una línea; sacarla de un repo público y de lo ya indexado es más difícil.
**Descartado**: "Sobre mí" como bloque de la portada; dejar los últimos posts fuera hasta `[C2]`; nombrar Sodimac y el cargo.
**Por qué se descartó**: el bloque alarga la portada y aprieta el hero; sin el componente habría que volver a tocar la portada en `[C2]`. Nombrar la empresa queda abierto: depende de la política de comunicación de Sodimac, que Mauricio debe revisar.

---

## 2026-12-12 — Deploy en Vercel: sitio estático sin adaptador, Node según Vercel

**Elegido**: proyecto de Vercel conectado al repo `mavaldivia/pagina-web` (plan Hobby), `main` como producción y previews automáticos para el resto de las ramas. Salida estática de Astro (`dist/`), sin `@astrojs/vercel` ni `vercel.json`; Vercel detecta el framework y usa `npm run build`. Node 26.x, el valor que Vercel dejó por defecto y el mismo que usamos en local.
**Razón**: el blog no tiene backend ni render en servidor, así que un adaptador no aporta nada. El redirect de `/` a `/es/` lo genera Astro como página estática.
**Descartado**: agregar el adaptador de Vercel; fijar Node en `22.x`.
**Por qué se descartó**: el adaptador solo hace falta con funciones o SSR (cambio de arquitectura que se discute antes). Fijar Node no resolvía ningún problema: el build pasa con 26.x.
**Nota**: un push a una rama cuyo commit ya está desplegado no genera preview; hace falta un commit nuevo.

---

## 2026-12-12 — Analítica: Vercel Analytics

**Elegido**: `@vercel/analytics` con su componente de Astro (`<Analytics />`) en el `<head>` de `BaseLayout.astro`. Mide visitas y páginas sin cookies.
**Razón**: el blog ya está en Vercel (plan Hobby), así que no suma cuenta ni servicio nuevo. Es lo mínimo que funciona.
**Descartado**: Plausible.
**Por qué se descartó**: es de pago o hay que alojarlo, y agrega un servicio más para un blog que recién parte. Si algún día se migra de plataforma, se cambia por Plausible.

---

## 2026-12-20 — Nombre del blog "Ni Tan Programador" y dominio propio pospuesto

**Elegido**: el blog se llama "Ni Tan Programador" por ahora (cabecera y título por defecto). Sigue en `pagina-web-nine-ivory.vercel.app`, sin dominio propio.
**Razón**: el blog no tiene visitas ni posts todavía, y un dominio es un gasto anual que no cambia nada de lo que se publica. El nombre sí se define ahora para que la cabecera deje de decir "Blog".
**Descartado**: comprar el dominio ahora.
**Por qué se descartó**: Mauricio prefiere no pagar hasta saber si el blog le engancha. Costo de referencia en `todos.md` (`[D2]`). Si más adelante cambia la URL, hay que dejar redirects desde la anterior y revisar que `[C4]` use la URL nueva.

---

## 2026-12-20 — Sistema de motion base: GSAP, ClientRouter de Astro y tokens en código

**Elegido**: `gsap` instalado y los valores de `docs/motion.md` pasados a `src/lib/motion.ts` (figura 1,0 s `power4.out`; interfaz 0,4 s `power3.out` con 12 px; desplazamiento 0,8 s `power2.inOut`; página 0,3 s). Cambio de página con `<ClientRouter />` en `BaseLayout.astro`, con el fundido de 0,3 s en `global.css` (`--motion-page-duration`, mismo valor que el token). La entrada de la interfaz corre con GSAP sobre los elementos con `data-reveal` (hoy solo `<main>`) en cada `astro:page-load`. Con `prefers-reduced-motion` no corre GSAP, el contenido no parte oculto y una regla global anula transiciones y animaciones CSS.
**Razón**: el router deja el cambio de página sin recarga y es la base de `[M3]`. Tener los valores en un solo archivo evita números sueltos en cada animación.
**Ajustes por el router**: Astro reemplaza los atributos de `<html>` en cada cambio de página, así que el script del tema pasa `data-theme` y la clase `js` a la página nueva en `astro:before-swap`; el botón de tema usa un listener en `document`, porque el botón se reemplaza en cada navegación. `<Analytics />` no se tocó (es un custom element y se vuelve a crear con cada página).
**Descartado**: CSS nativo (`@view-transition`) sin router.
**Por qué se descartó**: no funciona en Firefox y `[M3]` probablemente habría obligado a migrar al router de todas formas.
**Pendiente de ojo**: cómo se ve en la práctica la combinación de fundido de página y entrada del contenido (se superponen); Mauricio lo ajusta viéndolo.

---

## 2026-12-20 — Lottie: `lottie-web` liviano, SVG y carga diferida

**Elegido**: `lottie-web` con el build `lottie_light` (render SVG, sin expresiones de After Effects), en `src/components/Lottie.astro`. El JSON de Bodymovin va en `public/lottie/`. La librería se importa dinámicamente cuando la pieza está a 200 px de entrar en pantalla, así que queda en un chunk aparte (169 kB) que las páginas sin Lottie no piden. Con `prefers-reduced-motion` muestra el cuadro final sin reproducir.
**Razón**: es el reproductor de referencia de Bodymovin, así que lo que exporta After Effects se ve igual sin pasos intermedios; el SVG escala sin pixelarse y no pide WASM.
**Descartado**: `@lottiefiles/dotlottie-web` (canvas + WASM, formato `.lottie`); el build completo de `lottie-web`.
**Por qué se descartó**: dotlottie suma un formato y un WASM para una sola pieza hero; el build completo pesa más solo para correr expresiones, y las piezas de identidad se pueden exportar sin ellas. Si una pieza real las necesita, se cambia el import a `lottie_svg`.
**Límite conocido**: los colores del JSON son fijos, no siguen el tema claro/oscuro. Hay que elegir colores que se lean en los dos o exportar dos versiones.

---

## 2026-12-20 — Hero en código (descenso de gradiente) en vez de After Effects

**Elegido**: el hero de la portada lo arma Claude en código con GSAP + SVG (`src/components/HeroDescent.astro`): el descenso de gradiente de f(x) = x² con tasa 0,25, de x = 4 a x = 0,25. Mauricio eligió la idea entre tres (descenso de gradiente, los cinco temas como red, línea de código con cursor). Esto reemplaza, solo para el hero, la decisión "Producción de animaciones: mixto" del 2026-12-11. El componente Lottie (`[M6]`) queda disponible para piezas de After Effects que haga más adelante.
**Razón**: Mauricio no maneja After Effects y Claude no puede operarlo. En código el hero sigue el tema claro y oscuro (los colores de un JSON de Lottie son fijos), traduce las etiquetas a ES y EN, usa los tokens de `src/lib/motion.ts` y se ajusta viéndolo corriendo.
**Descartado**: hero como Lottie escrito a mano; aprender After Effects para esta pieza; las otras dos ideas.
**Por qué se descartó**: un Lottie a mano no suma nada sobre el código y pierde tema e idioma; aprender After Effects pide licencia y tiempo para una sola pieza. Las otras ideas cuentan menos (cursor) o piden más piezas por diseñar (red de temas); la de la red se puede retomar para las categorías.
**Detalle técnico**: GSAP redondea a enteros los valores en px del CSS, así que la curva usa `pathLength` 1000 para que el dibujado sea suave. La animación parte cuando el hero entra en pantalla, porque en móvil queda bajo el texto.

---

## 2026-12-20 — URL del blog: `ni-tan-programador.vercel.app`

**Elegido**: agregar `ni-tan-programador.vercel.app` como dominio de Production en Vercel, sin costo. Es la URL canónica del blog desde hoy.
**Razón**: la URL con sufijo aleatorio no decía nada del blog y se iba a repetir en sitemap, RSS y `hreflang`. Mejor fijarla antes de `[C4]`.
**Descartado**: dejar `pagina-web-nine-ivory.vercel.app` conectado, o con redirect hacia la nueva.
**Por qué se descartó**: el blog no tiene posts publicados todavía y Mauricio no pidió dejar redirect. Mauricio aprobó quitarla y quedó desconectada del proyecto. Si más adelante se compra dominio propio (`[D2]`), ahí sí conviene dejar redirect desde `ni-tan-programador.vercel.app`.

---

## 2026-12-20 — Páginas de posts: rutas en inglés, slug de tags y estilos propios del texto

**Elegido**: rutas `/{lang}/posts/`, `/{lang}/posts/{slug}/`, `/{lang}/category/{categoría}/` y `/{lang}/tag/{tag}/`, con los nombres en inglés como `/about/`. Los tags son texto libre, así que la URL usa un slug sin tildes ni espacios (`Machine Learning` → `machine-learning`) y la página muestra el nombre tal como se escribió la primera vez. Las 5 categorías tienen página aunque no tengan posts (estado vacío), porque la cabecera ya las enlaza. Los borradores (`draft: true`) no se publican en ninguna página. El texto del post se estiliza con una clase `.prose` en `global.css`, con solo lo que usan los posts.
**Razón**: lo mínimo que funciona; los helpers (`getPublishedPosts`, `getTagsByLang`, `tagSlug`) quedan en `src/i18n/posts.ts` para que `[C4]` (RSS y sitemap) los reutilice.
**Descartado**: `@tailwindcss/typography`; rutas traducidas (`/es/categoria/`).
**Por qué se descartó**: el plugin suma una dependencia para unas 100 líneas de CSS y su look no sigue los tokens del tema; las rutas traducidas complican el selector de idioma sin beneficio claro para un blog nuevo.
**Pendiente conocido**: los bloques de código usan el tema por defecto de Shiki (oscuro en los dos modos); si molesta en modo claro, se configura Shiki con un tema doble. `[M5]` traerá MDX (`@astrojs/mdx` aún no está instalado).

---

## 2026-12-21 — RSS, sitemap y SEO: `site` fijo, `hreflang` en el `<head>` y sin imagen Open Graph

**Elegido**: `site: 'https://ni-tan-programador.vercel.app'` en `astro.config.mjs`; sitemap con `@astrojs/sitemap` y su opción `i18n` (genera los `hreflang` del sitemap solo entre páginas que existen); un feed por idioma en `/{lang}/rss.xml` con `@astrojs/rss`; y un componente `SeoHead.astro` que escribe en el `<head>` `description`, `canonical`, `hreflang` con `x-default` (el idioma por defecto), Open Graph y `twitter:card`. El `hreflang` del `<head>` reutiliza lo que ya calculaba el selector de idioma (`translations` de posts y tags; en el resto, cambiar el prefijo), así que un post sin traducción no apunta a una página que no existe. Se agregó `description` opcional al schema de `posts`, usado en meta, Open Graph y feed; si falta, el meta usa la descripción del sitio.
**Razón**: lo mínimo que cumple el ítem sin inventar texto de Mauricio: la descripción del post la escribe él y, mientras no esté, la del sitio es un respaldo razonable.
**Descartado**: imagen Open Graph; el contenido completo del post en el feed; sufijo con el nombre del sitio en `<title>`; una página `/` en el sitemap.
**Por qué se descartó**: la imagen Open Graph es una pieza de diseño que no existe todavía (las tarjetas salen sin imagen, `twitter:card` es `summary`). El contenido completo en el feed pide `markdown-it` y `sanitize-html` para un blog sin posts; título, descripción y enlace bastan. El sufijo cambia el título de pestaña que ya aprobó Mauricio, sin que lo haya pedido. `/` es solo un redirect a `/es/` y no se lista.
**Pendiente conocido**: auditar el sitio desplegado con `firecrawl-seo-audit` tras el próximo push. `og:locale` quedó en `es_CL` y `en_US`.

---

## 2026-12-21 — Estantería de libros: se entra desde la categoría "Libros", sin ítem propio en el menú

**Elegido**: la estantería (`/{lang}/books/`) se enlaza con "Ver la estantería" desde `/{lang}/category/books/`. Dentro de cada grupo los libros van por título. La portada es un campo `cover` que solo acepta rutas bajo `/books/`.
**Razón**: el menú ya tiene "Libros" y el enlace en la categoría no lo recarga.
**Descartado**: un ítem "Estantería" en el menú; que "Libros" del menú apunte a la estantería.
**Por qué se descartó**: con el ítem extra la cabecera se partía en dos líneas en escritorio; cambiar el destino de "Libros" dejaba sin entrada a los posts de esa categoría.

---

## 2026-12-21 — Revelado al scroll: `ScrollTrigger` solo en lo que parte bajo la pantalla

**Elegido**: listas de posts y tarjetas de libros entran con la animación de interfaz al llegar con el scroll. Se ocultan desde JS y solo las que parten bajo la pantalla. El cambio de página queda como estaba (`ClientRouter` y fundido de 0,3 s).
**Razón**: lo que ya se ve lo cubre la entrada de la página, y sin JS o con `prefers-reduced-motion` no queda contenido escondido.
**Descartado**: ocultar por CSS todo lo marcado, como en `[data-reveal]`; transición de elemento compartido (`transition:name`) entre el listado y el post.
**Por qué se descartó**: ocultar por CSS suma un segundo fundido sobre lo visible y depende de que el script corra; la transición compartida la dejó fuera Mauricio por ahora.

---

## 2026-12-23 — Muestras de voz: se guardan fuera del repo

**Elegido**: los textos personales que Mauricio pasa para calibrar la voz (T2) van en `_contexto_global/voz_muestras_personales.md`, que no está en ningún repo. En el repo solo quedan las observaciones de estilo, en `voz_y_estilo.md`, que también es local.
**Razón**: el repo es público y los textos hablan de su carrera y de su familia.
**Descartado**: `docs/voz_muestras.md` dentro del repo, con el texto completo o recortado.
**Por qué se descartó**: una vez en un commit queda en el historial público, aunque se borre después. Si más adelante pasa textos públicos o poco personales, esos sí pueden ir al repo.
