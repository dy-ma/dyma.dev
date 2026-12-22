import { getCollection, type CollectionEntry } from 'astro:content';

export type Article = CollectionEntry<'articles'>;

export function formatArticleDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function compareByRecency(left: Article, right: Article) {
  return (
    right.data.date.getTime() - left.data.date.getTime() ||
    left.id.localeCompare(right.id)
  );
}

export async function getArticles() {
  return (await getCollection('articles')).sort(compareByRecency);
}

export async function getPublishedArticles() {
  return (await getArticles()).filter((article) => article.data.published);
}
