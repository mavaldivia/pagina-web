## TO DO

**Convención de priorización**: cada ítem pendiente lleva `(I:x C:y H:z → score)` — Impacto, Complejidad de desarrollo, Habilitación, escala 1–10. `score = √(I × H) / C`. Dentro de cada sección los ítems se ordenan de mayor a menor score.

**Convención de labores**: cada ítem lleva, cuando corresponde, sub-líneas `Claude:` (lo que hago yo) y `Mauricio:` (lo que ejecuta o decide Mauricio). Si uno de los dos no tiene labor en ese ítem, no se escribe esa línea.

**Convención de skills**: cada ítem lleva, cuando aportan, una sub-línea `Skills:` con dónde ayudan `/egm` (diseñar y revisar con revisores que no vieron la conversación) y `/firecrawl` (leer la web: docs vigentes, fuentes, auditar el sitio ya desplegado). Al ejecutar el ítem se ocupan esas skills; no se reemplazan por búsquedas o revisiones a mano. `/egm` solo lo puede lanzar Mauricio (la skill no se deja invocar por Claude): cuando toque, Claude deja el comando listo para pegar y sigue con el resto.

**Dependencias**: `[dep: ...]` manda sobre el score; un ítem con dependencias sin cerrar sigue bloqueado.

**Sección main** (`/todos main`): Fundamentos

> Decisiones de arquitectura en [`docs/decisiones.md`](../decisiones.md). Stack: Astro + Tailwind + TypeScript, bilingüe ES/EN, motion mixto (After Effects→Lottie y GSAP en código), deploy en Vercel.

### Fundamentos

### Contenido

- [ ] **[C5] Post de prueba en ES y EN**: un post real en cada idioma para validar el flujo de punta a punta. (I:5 C:1 H:7 → 5.92) `[dep: F3, F4]`
  - Claude: plantilla de post y el flujo de publicación.
  - Mauricio: escribir o elegir el tema del primer post.
  - Skills: `/egm-review-loop` sobre el post en ES y EN contra "Lo que no hay que hacer" de `voz_y_estilo.md` (lo que delata a una IA); `/firecrawl` (`search`, `scrape`) para fuentes públicas del tema y `firecrawl-qa` sobre el post ya desplegado (links, móvil, consola).
  - `[dep: T2]` el texto de los posts sale con la voz ya calibrada.
- [ ] **[C3] Página de libros**: estantería con leyendo/leído, autor y nota, enlazada a la reseña. (I:5 C:3 H:3 → 1.29) `[dep: C2]`
  - Claude: implementar.
  - Estado (2026-12-21): decidido por Mauricio. Ruta `/{lang}/books/` con grupos Leyendo y Leídos. El libro enlaza su reseña con un campo opcional `review` (slug del post; como el slug es igual en ES y EN, el enlace sale en el idioma que se ve y se omite si esa traducción no existe). Tarjetas con portada: campos opcionales `cover` (imagen en `public/books/`, servida desde el repo, sin enlazar a sitios externos) y `year` en el schema de `books`; sin `cover` la tarjeta cae a solo texto. Estado vacío cuando no hay libros. Se verifica con libros temporales (borrarlos al terminar) y se reemplaza el `ejemplo.md` por la estantería vacía. Cargar los libros reales, con su nota y reseña, es de Mauricio y no es parte del cierre.
  - Skills: `/firecrawl` (`search`, `scrape`) para traer los datos públicos de cada libro (autor, año, portada) en vez de tipearlos; la nota y la reseña son de Mauricio y no se rellenan.

### Motion

> Estilo de referencia: motion graphics de Dot CSV (YouTube / Instagram). Debe ser original y minimalista. Todo en código con GSAP + SVG, incluido el hero (ver `docs/decisiones.md`, 2026-12-20); el componente Lottie queda listo por si más adelante hay piezas de After Effects.

- [ ] **[M3] Transiciones entre páginas y animaciones de scroll**: sutiles, coherentes con el sistema de motion. (I:6 C:4 H:4 → 1.22) `[dep: M2, C2]`
  - Claude: implementar.
  - Estado (2026-12-21): enfoque decidido por Mauricio, así que no hace falta `/egm-lite`. Se mantiene el `ClientRouter` y el fundido de 0,3 s, y se suma solo revelado al scroll con `ScrollTrigger` (viene en el paquete `gsap`, sin dependencia nueva) en listas y tarjetas, con los tokens de `motion.ts`. Descartado por ahora: transición de elemento compartido (`transition:name`) entre el listado y el post. Con `prefers-reduced-motion` no corre y el contenido no parte oculto; los triggers se limpian en `astro:before-swap` y se recrean en `astro:page-load`. El ajuste a ojo de Mauricio (se superponen el fundido de página y la entrada del contenido, ver `decisiones.md`, 2026-12-20) no es parte del cierre: lo revisa él después, sobre el ítem ya cerrado.
  - Skills: `/egm-lite` para decidir el enfoque (View Transitions de Astro o GSAP) y dejarlo en `decisiones.md`; `/firecrawl` (`developer-index`) para la doc vigente de View Transitions y ScrollTrigger, y `firecrawl-interact` para ver cómo resuelven las transiciones los sitios de referencia.
- [ ] **[M5] Animaciones explicativas en posts**: componente reutilizable para incrustar una animación en un post MDX, más una primera animación (ej. algoritmo o concepto de ML). (I:8 C:6 H:6 → 1.15) `[dep: M2, C5]`
  - Claude: componente y primer ejemplo.
  - Mauricio: elegir el concepto a animar.
  - Skills: `/egm` (draft y review) para diseñar el componente antes de escribir código (API, cómo entra en MDX, `prefers-reduced-motion`); `/firecrawl` (`research-papers`, `search`) para chequear que la animación diga algo correcto sobre el concepto elegido, y `developer-index` para `@astrojs/mdx`.

### Transversal

- [ ] **[T2] Calibrar la voz del blog**: afinar `_contexto_global/voz_y_estilo.md` con textos tuyos y probarlo con un párrafo de prueba antes del primer post. (I:9 C:2 H:9 → 4.50)
  - Mauricio: pasar 3-5 textos escritos sin IA (apuntes, correos largos, mensajes, posts o notas de libros) y comentar los párrafos de prueba.
  - Claude: guardar los fragmentos representativos en `docs/voz_muestras.md`, escribir 2 variantes de un párrafo sobre un tema tuyo y registrar tu feedback en `voz_y_estilo.md`.
  - Skills: `/egm-review-loop` sobre los párrafos de prueba contra el estándar de `voz_y_estilo.md`, para sacar lo que delata a una IA antes de que Mauricio los lea; `/firecrawl` (`scrape`) solo si Mauricio pasa URLs de textos suyos públicos, para guardarlos en `docs/voz_muestras.md`.

### Otros

- [ ] **[D2] Dominio propio (pospuesto, sin fecha)**: hoy el blog vive en `ni-tan-programador.vercel.app`. El nombre ya está decidido ("Ni Tan Programador", ver `done.md`); falta decidir si se compra dominio. (I:4 C:2 H:3 → 1.73)
  - Costo de referencia, a verificar al comprar: `.cl` unos US$11,5 al año con IVA según la [tabla de NIC Chile](https://nic.cl/dominios/fees-usd.html) (vigente desde nov 2023; un calculador de terceros lo pone en $9.940 + IVA); `.com` unos US$10,5 al año en Cloudflare Registrar, con la renovación al mismo precio, y más caro en otros registradores como Namecheap, donde la renovación sube.
  - Mauricio: decidir si compra el dominio y cuál (`.cl` o `.com`).
  - Claude: apuntar el dominio en Vercel `[dep: D1]`; si cambia la URL, actualizar `site` en `astro.config.mjs` y la línea `Sitemap` de `public/robots.txt` (sitemap, RSS y `hreflang` salen de `site`).
  - Skills: `/firecrawl` (`search`, `scrape`) para verificar los precios vigentes en nic.cl y Cloudflare Registrar antes de que decidas, que es lo que pide "a verificar al comprar".
