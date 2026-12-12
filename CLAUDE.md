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
Pendientes: se completan con los reales del `package.json` al crear el proyecto (`[F2]` en `docs/tracking/todos.md`).

## Convenciones
- Posts y textos de interfaz en ES y EN; nombres de variables, funciones y archivos en inglés
- Componentes en PascalCase (`.astro` / `.tsx`), archivos en kebab-case
- Export nombrado en TypeScript (no default export)
- Categorías fijas + tags libres; los libros llevan campos propios (autor, estado, nota)
- Diseño minimalista y original; toda animación respeta `prefers-reduced-motion`
- Todo texto del blog (posts, "Sobre mí", textos de interfaz) tiene que sonar a Mauricio, como si lo hubiera escrito él. Antes de redactar, leer `_contexto_global/voz_y_estilo.md`. No inventarle opiniones, anécdotas ni cifras: dejar `[Mauricio: ...]` donde falten
- Postura del blog: Mauricio se define como un eterno aprendiz, no como experto (`_contexto_global/perfil.md`). Los posts cuentan lo que va aprendiendo y por dónde entró a cada tema; no enseñan desde la autoridad
- Política sobre Sodimac: los posts explican metodologías, nunca datos ni información real (cifras, nombres internos, datos de clientes). Los ejemplos usan números y casos ficticios o públicos. Al revisar un borrador, marcar todo lo que parezca dato real de Sodimac y reemplazarlo por un ejemplo ficticio antes de publicar. El repo es público, así que aplica también a código, capturas y notas

## Lo que NO se cambia sin discutir primero
- Astro como framework (no migrar a Next.js ni a un SPA)
- Contenido como archivos Markdown/MDX en el repo (no CMS)
- Agregar backend, base de datos o estado global

## Flujo de trabajo
- `docs/tracking/todos.md`: pendientes priorizados por sección (`/todos`)
- `docs/tracking/done.md`: ítems completados
- `docs/decisiones.md`: qué se eligió y qué se descartó, con razón
