import { getCollection, type CollectionEntry } from 'astro:content';
import { languages, type Lang } from './ui';

type Post = CollectionEntry<'posts'>;

// Un post y su traducción comparten nombre de archivo: `es/x.md` ↔ `en/x.md`.
// El id de la entrada es `es/x`, así que la carpeta da el idioma y el resto el slug.
export function postLang(post: Post): Lang {
  return post.id.split('/')[0] as Lang;
}

export function postSlug(post: Post): string {
  return post.id.split('/').slice(1).join('/');
}

export function postPath(lang: Lang, slug: string): string {
  return `/${lang}/posts/${slug}/`;
}

export async function getPostTranslations(
  post: Post,
): Promise<Partial<Record<Lang, string>>> {
  const slug = postSlug(post);
  const published = await getCollection('posts', (p) => !p.data.draft);
  const ids = new Set(published.map((p) => p.id));
  const paths: Partial<Record<Lang, string>> = {};
  for (const lang of languages) {
    if (ids.has(`${lang}/${slug}`)) paths[lang] = postPath(lang, slug);
  }
  return paths;
}
