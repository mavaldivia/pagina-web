# Página web

Mi blog personal. Aquí dejo lo que voy viendo y aprendiendo en el día a día, por si más adelante le sirve a alguien: mi experiencia profesional, finanzas personales, machine learning, algoritmos, inteligencia artificial y los libros que me estoy leyendo o que ya me leí.

No soy experto en nada; soy adicto a aprender. Por eso los posts cuentan lo que voy entendiendo y por dónde entré a cada tema.

## Estado

Está armado el esqueleto del sitio (Astro con Tailwind) con el layout base, la tipografía, la paleta, el modo claro y oscuro y las rutas en español e inglés (`/es/` y `/en/`) con selector de idioma. Ya están la portada, con un hero animado (el descenso de gradiente de una parábola), y "Sobre mí" (`/es/about/` y `/en/about/`). También están las páginas de listado de posts, post individual, categorías y tags (`/es/posts/`, `/es/category/ml-ai/`, `/es/tag/...`), pero todavía no hay posts publicados. La estantería de libros (`/es/books/`, `/en/books/`) se abre desde la categoría Libros y por ahora está vacía. En las listas de posts y en la estantería, lo que queda bajo la pantalla va apareciendo al hacer scroll. Cada idioma tiene su feed RSS (`/es/rss.xml`, `/en/rss.xml`), y el sitio genera sitemap, `robots.txt` y metadatos para buscadores y redes (Open Graph, `hreflang`). Para verlo: `npm install` y `npm run dev`. El plan está en [`docs/tracking/todos.md`](docs/tracking/todos.md) y lo ya hecho en [`docs/tracking/done.md`](docs/tracking/done.md).

## Qué va a tener

- Posts en español y en inglés.
- Categorías fijas (trabajo, finanzas, ML e IA, algoritmos, libros) y tags para cruzar temas.
- Diseño minimalista, con animaciones tipo motion graphics en la portada, dentro de los posts y al navegar.

## Stack

- Astro, TypeScript y Tailwind CSS.
- Posts en Markdown/MDX dentro del repo.
- GSAP y SVG para las animaciones en código, incluido el hero de la portada. Hay un componente Lottie (`lottie-web`) listo por si más adelante hay piezas hechas en After Effects.
- Deploy en Vercel.

## Documentación

- [`docs/decisiones.md`](docs/decisiones.md): qué se eligió, qué se descartó y por qué.
- [`CLAUDE.md`](CLAUDE.md): contexto y convenciones del proyecto para Claude Code.
