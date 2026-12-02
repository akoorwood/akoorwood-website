// Temporary repository-backed editorial source. Replace with authenticated CMS adapter later.
const articles = []
export function getPublishedArticles() {
  return articles.filter(a => a.status === 'published' && Number.isFinite(Date.parse(a.publishedAt)) && Date.parse(a.publishedAt) <= Date.now()).sort((a,b) => Date.parse(b.publishedAt)-Date.parse(a.publishedAt))
}
export function getPublishedArticle(slug) {
  return getPublishedArticles().find(a => a.slug === slug)
}
