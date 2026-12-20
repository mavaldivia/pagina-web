## TO DO

**Convención de priorización**: cada ítem pendiente lleva `(I:x C:y H:z → score)` — Impacto, Complejidad de desarrollo, Habilitación, escala 1–10. `score = √(I × H) / C`. Dentro de cada sección los ítems se ordenan de mayor a menor score.

**Convención de labores**: cada ítem lleva, cuando corresponde, sub-líneas `Claude:` (lo que hago yo) y `Mauricio:` (lo que ejecuta o decide Mauricio). Si uno de los dos no tiene labor en ese ítem, no se escribe esa línea.

**Dependencias**: `[dep: ...]` manda sobre el score; un ítem con dependencias sin cerrar sigue bloqueado.

**Sección main** (`/todos main`): Fundamentos

> Decisiones de arquitectura en [`docs/decisiones.md`](../decisiones.md). Stack: Astro + Tailwind + TypeScript, bilingüe ES/EN, motion mixto (After Effects→Lottie y GSAP en código), deploy en Vercel.

### Fundamentos

### Contenido

- [ ] **[C5] Post de prueba en ES y EN**: un post real en cada idioma para validar el flujo de punta a punta. (I:5 C:1 H:7 → 5.92) `[dep: F3, F4]`
  - Claude: plantilla de post y el flujo de publicación.
  - Mauricio: escribir o elegir el tema del primer post.
  - `[dep: T2]` el texto de los posts sale con la voz ya calibrada.
- [ ] **[C4] RSS por idioma, sitemap y SEO**: feed por idioma, `sitemap.xml`, metadatos Open Graph y `hreflang`. (I:6 C:2 H:4 → 2.45) `[dep: F3, C2]`
  - Claude: implementar.
- [ ] **[C2] Listado de posts, post individual, páginas de categoría y de tag**. (I:8 C:4 H:6 → 1.73) `[dep: F3, F4, F5]`
  - Claude: implementar.
- [ ] **[C3] Página de libros**: estantería con leyendo/leído, autor y nota, enlazada a la reseña. (I:5 C:3 H:3 → 1.29) `[dep: C2]`
  - Claude: implementar.

### Motion

> Estilo de referencia: motion graphics de Dot CSV (YouTube / Instagram). Debe ser original y minimalista. Mixto: piezas de identidad en After Effects→Lottie (Mauricio) y animaciones explicativas y de interfaz en código con GSAP.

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

- [ ] **[D4] URL limpia en Vercel**: cambiar el subdominio `.vercel.app` por uno que use el nombre del blog, sin pagar. Hoy es `pagina-web-nine-ivory.vercel.app`. (I:3 C:1 H:2 → 2.45)
  - Mauricio: en Settings > Domains del proyecto, cambiar a algo como `ni-tan-programador.vercel.app` (depende de que esté libre).
  - Claude: revisar que no queden referencias a la URL anterior en el repo y, cuando exista `[C4]`, que sitemap, RSS y `hreflang` usen la nueva `[dep: C4]`.
- [ ] **[D2] Dominio propio (pospuesto, sin fecha)**: hoy el blog vive en `pagina-web-nine-ivory.vercel.app`. El nombre ya está decidido ("Ni Tan Programador", ver `done.md`); falta decidir si se compra dominio. (I:4 C:2 H:3 → 1.73)
  - Costo de referencia, a verificar al comprar: `.cl` unos US$11,5 al año con IVA según la [tabla de NIC Chile](https://nic.cl/dominios/fees-usd.html) (vigente desde nov 2023; un calculador de terceros lo pone en $9.940 + IVA); `.com` unos US$10,5 al año en Cloudflare Registrar, con la renovación al mismo precio, y más caro en otros registradores como Namecheap, donde la renovación sube.
  - Mauricio: decidir si compra el dominio y cuál (`.cl` o `.com`).
  - Claude: apuntar el dominio en Vercel `[dep: D1]`; si cambia la URL, revisar que `[C4]` (sitemap, RSS, `hreflang`) use la nueva.

### Transversal

- [ ] **[T2] Calibrar la voz del blog**: afinar `_contexto_global/voz_y_estilo.md` con textos tuyos y probarlo con un párrafo de prueba antes del primer post. (I:9 C:2 H:9 → 4.50)
  - Mauricio: pasar 3-5 textos escritos sin IA (apuntes, correos largos, mensajes, posts o notas de libros) y comentar los párrafos de prueba.
  - Claude: guardar los fragmentos representativos en `docs/voz_muestras.md`, escribir 2 variantes de un párrafo sobre un tema tuyo y registrar tu feedback en `voz_y_estilo.md`.
