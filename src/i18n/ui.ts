export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'es';

const es = {
  'nav.label': 'Principal',
  'lang.label': 'Idioma',
  'theme.toggle': 'Cambiar entre modo claro y oscuro',
  'category.work': 'Trabajo',
  'category.finance': 'Finanzas',
  'category.ml-ai': 'ML e IA',
  'category.algorithms': 'Algoritmos',
  'category.books': 'Libros',
  'nav.about': 'Sobre mí',
  'nav.posts': 'Posts',
  'books.title': 'Estantería',
  'books.shelf': 'Ver la estantería',
  'books.reading': 'Leyendo',
  'books.read': 'Leídos',
  'books.empty': 'Todavía no hay libros en la estantería.',
  'books.rating': 'Nota',
  'books.review': 'Leer reseña',
  'site.description':
    'Lo que voy aprendiendo de machine learning, algoritmos, IA, finanzas personales, mi trabajo y los libros que leo.',
  'home.title': 'Hola, soy Mauricio',
  'home.intro1':
    'Soy ingeniero civil industrial y trabajo con datos, automatización e IA. No me considero experto en nada: me gusta estar aprendiendo cosas nuevas todo el tiempo, y este blog es donde dejo por escrito lo que voy entendiendo.',
  'home.intro2':
    'Hablo de mi experiencia profesional, finanzas personales, machine learning, algoritmos, IA y los libros que leo. En cada post cuento por dónde entré al tema, qué me costó y qué todavía no entiendo.',
  'home.about': 'Más sobre mí',
  'home.latest': 'Últimos posts',
  'home.empty': 'Todavía no hay posts publicados.',
  'home.all': 'Ver todos los posts',
  'posts.title': 'Todos los posts',
  'category.empty': 'Todavía no hay posts en esta categoría.',
  'tag.label': 'Etiqueta',
  'post.tags': 'Etiquetas',
  'about.title': 'Sobre mí',
  'about.p1':
    'Soy Mauricio y vivo en Santiago de Chile. Estudié Ingeniería Civil Industrial en la UC (2013 a 2019) y en 2022 hice el curso Machine Learning with Python del MIT.',
  'about.p2':
    'Trabajo en datos, automatización e IA. Me muevo entre modelamiento matemático y optimización, pipelines de datos en la nube, machine learning e IA generativa con agentes. Mis proyectos propios los armo con Claude Code.',
  'about.p3':
    'No me considero experto en nada. Soy más bien un eterno aprendiz: me gusta aprender cosas nuevas todo el tiempo y moverme entre temas. Con tantos estímulos a veces cuesta ver por dónde entrar a algo nuevo, y eso también lo voy a contar aquí.',
  'about.p4':
    'Lo que cuento de mi trabajo son metodologías. Los ejemplos llevan números ficticios o públicos, nunca datos reales, y las opiniones son mías.',
  'about.links': 'Dónde encontrarme',
  'hero.label':
    'Un punto baja por la curva f(x) = x² en pasos cada vez más cortos, desde x = 4 hasta casi x = 0.',
  'hero.rate': 'Tasa 0,25',
} as const;

export type UiKey = keyof typeof es;

const en: Record<UiKey, string> = {
  'nav.label': 'Main',
  'lang.label': 'Language',
  'theme.toggle': 'Switch between light and dark mode',
  'category.work': 'Work',
  'category.finance': 'Finance',
  'category.ml-ai': 'ML & AI',
  'category.algorithms': 'Algorithms',
  'category.books': 'Books',
  'nav.about': 'About',
  'nav.posts': 'Posts',
  'books.title': 'Bookshelf',
  'books.shelf': 'See the bookshelf',
  'books.reading': 'Reading',
  'books.read': 'Read',
  'books.empty': 'No books on the shelf yet.',
  'books.rating': 'Rating',
  'books.review': 'Read review',
  'site.description':
    'What I’m learning about machine learning, algorithms, AI, personal finance, my work and the books I read.',
  'home.title': "Hi, I'm Mauricio",
  'home.intro1':
    "I'm an industrial engineer and I work with data, automation and AI. I don't consider myself an expert in anything: I like learning new things all the time, and this blog is where I write down what I'm starting to understand.",
  'home.intro2':
    'I write about my professional experience, personal finance, machine learning, algorithms, AI and the books I read. In each post I tell how I got into the topic, what was hard, and what I still don’t understand.',
  'home.about': 'More about me',
  'home.latest': 'Latest posts',
  'home.empty': 'No posts published yet.',
  'home.all': 'See all posts',
  'posts.title': 'All posts',
  'category.empty': 'No posts in this category yet.',
  'tag.label': 'Tag',
  'post.tags': 'Tags',
  'about.title': 'About me',
  'about.p1':
    'I’m Mauricio and I live in Santiago, Chile. I studied Industrial Engineering at UC Chile (2013 to 2019) and in 2022 I took the Machine Learning with Python course from MIT.',
  'about.p2':
    'I work with data, automation and AI. I move between mathematical modeling and optimization, cloud data pipelines, machine learning and generative AI with agents. I build my own projects with Claude Code.',
  'about.p3':
    'I don’t consider myself an expert in anything. I’m more of a perpetual learner: I like learning new things all the time and moving between topics. With so many stimuli it’s sometimes hard to see where to start with something new, and I’ll write about that too.',
  'about.p4':
    'What I share about my work is methodology. The examples use made-up or public numbers, never real data, and the opinions are mine.',
  'about.links': 'Where to find me',
  'hero.label':
    'A point moves down the curve f(x) = x² in smaller and smaller steps, from x = 4 to almost x = 0.',
  'hero.rate': 'Rate 0.25',
};

const ui: Record<Lang, Record<UiKey, string>> = { es, en };

export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key];
}

// Misma página en otro idioma, para las páginas que existen en los dos (portada, listados).
// Los posts pasan sus traducciones explícitas (ver `src/i18n/posts.ts`).
export function switchLangPath(pathname: string, to: Lang): string {
  return pathname.replace(/^\/(es|en)(?=\/|$)/, `/${to}`);
}
