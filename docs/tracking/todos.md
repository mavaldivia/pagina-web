## TO DO

**Convención de priorización**: cada ítem pendiente lleva `(I:x C:y H:z → score)` — Impacto, Complejidad de desarrollo, Habilitación, escala 1–10. `score = √(I × H) / C`. Dentro de cada sección los ítems se ordenan de mayor a menor score.

**Convención de labores**: cada ítem lleva, cuando corresponde, sub-líneas `Claude:` (lo que hago yo) y `Mauricio:` (lo que ejecuta o decide Mauricio). Si uno de los dos no tiene labor en ese ítem, no se escribe esa línea.

**Dependencias**: `[dep: ...]` manda sobre el score; un ítem con dependencias sin cerrar sigue bloqueado.

**Sección main** (`/todos main`): Fundamentos

> Decisiones de arquitectura en [`docs/decisiones.md`](../decisiones.md). Stack: Astro + Tailwind + TypeScript, bilingüe ES/EN, motion mixto (After Effects→Lottie y GSAP en código), deploy en Vercel.

### Fundamentos

- [ ] **[F1] Repo y control de versiones**: `git init` y repo GitHub nuevo para el proyecto (un proyecto = un repo). (I:6 C:1 H:9 → 7.35)
  - Claude: `git init`, `.gitignore` y primer commit (hecho 2026-12-11, rama `main`).
  - Mauricio: crear el repo público en GitHub (decidido: público) y pasarme la URL para conectar el remote y hacer el primer push.
- [ ] **[F2] Scaffolding Astro + Tailwind + TypeScript**: proyecto base con ESLint + Prettier; completar la sección Comandos de `CLAUDE.md` con los reales. (I:8 C:2 H:10 → 4.47) `[dep: F1]`
  - Claude: crear el proyecto, configurar y verificar que `dev` y `build` corren.
- [ ] **[F4] Content collections**: `posts` (título, fecha, categoría, tags, idioma, borrador) y `libros` (autor, estado leyendo/leído, nota). Definir las 5-6 categorías fijas. (I:8 C:3 H:9 → 2.83) `[dep: F2]`
  - Claude: esquemas con Zod y un ejemplo de cada colección.
  - Mauricio: confirmar la lista de categorías.
- [ ] **[F5] Layout base y tema**: tipografía, escala de espaciado, paleta minimalista y modo claro/oscuro. (I:7 C:3 H:8 → 2.49) `[dep: F2]`
  - Claude: layout, cabecera, pie y tokens de diseño.
  - Mauricio: dar el visto bueno a la tipografía y paleta.
- [ ] **[F3] Esquema de i18n ES/EN**: rutas por idioma (`/es/`, `/en/`), selector de idioma, textos de interfaz traducidos y vínculo entre un post y su traducción. (I:8 C:4 H:9 → 2.12) `[dep: F2]`
  - Claude: proponer el esquema (decisión de arquitectura: 2 opciones con tradeoff) y, con acuerdo, implementarlo.

### Contenido

- [ ] **[C5] Post de prueba en ES y EN**: un post real en cada idioma para validar el flujo de punta a punta. (I:5 C:1 H:7 → 5.92) `[dep: F3, F4]`
  - Claude: plantilla de post y el flujo de publicación.
  - Mauricio: escribir o elegir el tema del primer post.
  - `[dep: T2]` el texto de los posts sale con la voz ya calibrada.
- [ ] **[C4] RSS por idioma, sitemap y SEO**: feed por idioma, `sitemap.xml`, metadatos Open Graph y `hreflang`. (I:6 C:2 H:4 → 2.45) `[dep: F3, C2]`
  - Claude: implementar.
- [ ] **[C1] Portada y "Sobre mí"**: presentación breve, últimos posts y enlaces (LinkedIn, GitHub). (I:7 C:3 H:5 → 1.97) `[dep: F3, F5]`
  - Claude: estructura de las páginas.
  - Mauricio: redactar la presentación en ES y EN, o corregir el primer borrador que parte de su definición como eterno aprendiz (`perfil.md`).
- [ ] **[C2] Listado de posts, post individual, páginas de categoría y de tag**. (I:8 C:4 H:6 → 1.73) `[dep: F3, F4, F5]`
  - Claude: implementar.
- [ ] **[C3] Página de libros**: estantería con leyendo/leído, autor y nota, enlazada a la reseña. (I:5 C:3 H:3 → 1.29) `[dep: C2]`
  - Claude: implementar.

### Motion

> Estilo de referencia: motion graphics de Dot CSV (YouTube / Instagram). Debe ser original y minimalista. Mixto: piezas de identidad en After Effects→Lottie (Mauricio) y animaciones explicativas y de interfaz en código con GSAP.

- [ ] **[M1] Referencias de animación**: elegir 3-5 animaciones concretas de Dot CSV que te gusten y decir qué te gusta de cada una (ritmo, formas, tipografía, color). (I:9 C:1 H:9 → 9.00)
  - Mauricio: reunir los links y las notas.
  - Claude: traducirlas a un lenguaje de movimiento propio (curvas, duraciones, formas) en `docs/`.
- [ ] **[M2] Sistema de motion base**: GSAP, View Transitions de Astro, tokens de duración y easing, y respeto de `prefers-reduced-motion`. (I:8 C:4 H:9 → 2.12) `[dep: F5, M1]`
  - Claude: implementar.
- [ ] **[M6] Integración Lottie**: componente que carga el JSON exportado de After Effects (Bodymovin) con carga diferida. (I:6 C:3 H:4 → 1.63) `[dep: M2]`
  - Claude: componente y ejemplo con una animación de prueba.
  - Mauricio: producir en After Effects la primera pieza (hero) y exportarla.
- [ ] **[M3] Transiciones entre páginas y animaciones de scroll**: sutiles, coherentes con el sistema de motion. (I:6 C:4 H:4 → 1.22) `[dep: M2, C2]`
  - Claude: implementar.
- [ ] **[M5] Animaciones explicativas en posts**: componente reutilizable para incrustar una animación en un post MDX, más una primera animación (ej. algoritmo o concepto de ML). (I:8 C:6 H:6 → 1.15) `[dep: M2, C5]`
  - Claude: componente y primer ejemplo.
  - Mauricio: elegir el concepto a animar.
- [ ] **[M4] Hero animado de portada**: pieza de identidad del sitio. (I:8 C:6 H:5 → 1.05) `[dep: M1, M6, C1]`
  - Claude: integrar y ajustar el hero.
  - Mauricio: la animación fuente en After Effects (ver `[M6]`).

### Deploy

- [ ] **[D1] Deploy en Vercel**: proyecto conectado al repo, con previews por rama. (I:8 C:2 H:6 → 3.46) `[dep: F2]`
  - Claude: configuración y verificación del build.
  - Mauricio: conectar la cuenta de Vercel con el repo.
- [ ] **[D2] Nombre del blog y dominio**. (I:6 C:2 H:5 → 2.74)
  - Mauricio: decidir el nombre y comprar el dominio.
  - Claude: apuntar el dominio en Vercel `[dep: D1]`.
- [ ] **[D3] Analítica liviana**: medición de visitas respetuosa con la privacidad (Vercel Analytics o Plausible). (I:3 C:2 H:2 → 1.22) `[dep: D1]`
  - Mauricio: elegir la herramienta.
  - Claude: integrar.

### Transversal

- [ ] **[T1] Política de publicación sobre Sodimac**: definir qué se puede contar del trabajo sin exponer información confidencial (cifras, nombres internos, datos de clientes) y revisar con ese criterio antes de publicar. (I:7 C:1 H:6 → 6.48)
  - Mauricio: decidir el criterio.
  - Claude: dejarlo escrito en `CLAUDE.md` y usarlo al revisar borradores.
- [ ] **[T2] Calibrar la voz del blog**: afinar `_contexto_global/voz_y_estilo.md` con textos tuyos y probarlo con un párrafo de prueba antes del primer post. (I:9 C:2 H:9 → 4.50)
  - Mauricio: pasar 3-5 textos escritos sin IA (apuntes, correos largos, mensajes, posts o notas de libros) y comentar los párrafos de prueba.
  - Claude: guardar los fragmentos representativos en `docs/voz_muestras.md`, escribir 2 variantes de un párrafo sobre un tema tuyo y registrar tu feedback en `voz_y_estilo.md`.
