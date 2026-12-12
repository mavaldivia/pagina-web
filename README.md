# Página web

Mi blog personal. Aquí dejo lo que voy viendo y aprendiendo en el día a día, por si más adelante le sirve a alguien: mi experiencia profesional, finanzas personales, machine learning, algoritmos, inteligencia artificial y los libros que me estoy leyendo o que ya me leí.

No soy experto en nada; soy adicto a aprender. Por eso los posts cuentan lo que voy entendiendo y por dónde entré a cada tema.

## Estado

Está armado el esqueleto del sitio (Astro con Tailwind) con el layout base, la tipografía, la paleta, el modo claro y oscuro y las rutas en español e inglés (`/es/` y `/en/`) con selector de idioma. Ya están la portada y "Sobre mí" (`/es/about/` y `/en/about/`), y todavía no hay posts. Para verlo: `npm install` y `npm run dev`. El plan está en [`docs/tracking/todos.md`](docs/tracking/todos.md) y lo ya hecho en [`docs/tracking/done.md`](docs/tracking/done.md).

## Qué va a tener

- Posts en español y en inglés.
- Categorías fijas (trabajo, finanzas, ML e IA, algoritmos, libros) y tags para cruzar temas.
- Diseño minimalista, con animaciones tipo motion graphics en la portada, dentro de los posts y al navegar.

## Stack

- Astro, TypeScript y Tailwind CSS.
- Posts en Markdown/MDX dentro del repo.
- GSAP para animaciones en código y Lottie para piezas hechas en After Effects.
- Deploy en Vercel.

## Documentación

- [`docs/decisiones.md`](docs/decisiones.md): qué se eligió, qué se descartó y por qué.
- [`CLAUDE.md`](CLAUDE.md): contexto y convenciones del proyecto para Claude Code.
