import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts, postPath, postSlug } from '../../i18n/posts';
import { languages, useTranslations, type Lang } from '../../i18n/ui';
import { siteName } from '../../lib/site';

export function getStaticPaths() {
  return languages.map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const t = useTranslations(lang);
  const posts = await getPublishedPosts(lang);

  return rss({
    title: siteName,
    description: t('site.description'),
    site: new URL(`/${lang}/`, context.site),
    customData: `<language>${lang}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postPath(lang, postSlug(post)),
      categories: [t(`category.${post.data.category}`), ...post.data.tags],
    })),
  });
}
