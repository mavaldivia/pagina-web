# Página web — Blog personal

> Blog bilingüe (ES/EN) de Mauricio sobre experiencia profesional, finanzas personales, machine learning, algoritmos, IA y libros, con motion graphics minimalistas estilo After Effects.

## Stack
- **Framework**: Astro + TypeScript
- **Estilos**: Tailwind CSS
- **Contenido**: Markdown/MDX en content collections (dentro del repo, sin CMS)
- **Idiomas**: español (por defecto) e inglés, desde el inicio
- **Animación**: GSAP + SVG/Canvas en código; Lottie para piezas hechas en After Effects (mixto)
- **Backend / DB / Auth**: ninguno por ahora
- **Deploy**: Vercel

## Comandos
- `npm install`: instala dependencias
- `npm run dev`: servidor de desarrollo (Astro 7 lo deja en segundo plano; se detiene con `npx astro dev stop`)
- `npm run build`: build de producción en `dist/`
- `npm run preview`: sirve el build local
- `npm run lint`: ESLint
- `npm run format`: Prettier escribe los cambios (`format:check` solo revisa)

## Convenciones
- Posts y textos de interfaz en ES y EN; nombres de variables, funciones y archivos en inglés
- i18n: rutas `/es/` y `/en/`; textos de interfaz en `src/i18n/ui.ts`. Un post y su traducción comparten nombre de archivo (`src/content/posts/es/x.md` ↔ `src/content/posts/en/x.md`); el idioma sale de la carpeta
- Componentes en PascalCase (`.astro` / `.tsx`), archivos en kebab-case
- Export nombrado en TypeScript (no default export)
- Categorías fijas + tags libres; los libros llevan campos propios (autor, estado, nota). Categorías: `work`, `finance`, `ml-ai`, `algorithms`, `books` (`src/lib/categories.ts`); colecciones en `src/content.config.ts`
- Diseño minimalista y original; toda animación respeta `prefers-reduced-motion`
- Todo texto del blog (posts, "Sobre mí", textos de interfaz) tiene que sonar a Mauricio, como si lo hubiera escrito él. Antes de redactar, leer `_contexto_global/voz_y_estilo.md`. No inventarle opiniones, anécdotas ni cifras: dejar `[Mauricio: ...]` donde falten
- Postura del blog: Mauricio se define como un eterno aprendiz, no como experto (`_contexto_global/perfil.md`). Los posts cuentan lo que va aprendiendo y por dónde entró a cada tema; no enseñan desde la autoridad
- Política sobre Sodimac: los posts explican metodologías, nunca datos ni información real (cifras, nombres internos, datos de clientes). Los ejemplos usan números y casos ficticios o públicos. Al revisar un borrador, marcar todo lo que parezca dato real de Sodimac y reemplazarlo por un ejemplo ficticio antes de publicar. El repo es público, así que aplica también a código, capturas y notas

## Lo que NO se cambia sin discutir primero
- Astro como framework (no migrar a Next.js ni a un SPA)
- Contenido como archivos Markdown/MDX en el repo (no CMS)
- Agregar backend, base de datos o estado global

## Flujo de trabajo
- `docs/tracking/todos.md`: pendientes priorizados por sección (`/todos`). Cada ítem indica en `Skills:` dónde aportan `/egm` y `/firecrawl`; al ejecutarlo se ocupan (`/egm` lo lanza Mauricio, Claude deja el comando listo)
- `docs/tracking/done.md`: ítems completados
- `docs/decisiones.md`: qué se eligió y qué se descartó, con razón
