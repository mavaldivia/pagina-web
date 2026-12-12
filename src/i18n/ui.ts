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
