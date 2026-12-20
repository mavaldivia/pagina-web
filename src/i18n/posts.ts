import { getCollection, type CollectionEntry } from 'astro:content';
import type { Category } from '../lib/categories';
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

export function categoryPath(lang: Lang, category: Category): string {
  return `/${lang}/category/${category}/`;
}

export function tagPath(lang: Lang, tag: string): string {
  return `/${lang}/tag/${tagSlug(tag)}/`;
}

// Los tags son texto libre ("Machine Learning"); la URL usa su versión sin tildes ni espacios.
export function tagSlug(tag: string): string {
  return tag
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export async function getPublishedPosts(lang: Lang): Promise<Post[]> {
  const posts = await getCollection('posts', (p) => !p.data.draft);
  return posts
    .filter((p) => postLang(p) === lang)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

// Tags de un idioma agrupados por slug; el nombre es el primero que aparece.
export async function getTagsByLang(
  lang: Lang,
): Promise<Map<string, { name: string; posts: Post[] }>> {
  const tags = new Map<string, { name: string; posts: Post[] }>();
  for (const post of await getPublishedPosts(lang)) {
    for (const tag of post.data.tags) {
      const slug = tagSlug(tag);
      const entry = tags.get(slug) ?? { name: tag, posts: [] };
      entry.posts.push(post);
      tags.set(slug, entry);
    }
  }
  return tags;
}

export function formatPostDate(lang: Lang, date: Date): string {
  return new Intl.DateTimeFormat(lang, {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(date);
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
