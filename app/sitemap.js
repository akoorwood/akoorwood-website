import { getPublishedArticles } from '../lib/articles'
import { products } from '../lib/products'
import { categories, categoryUrl } from '../lib/catalog-seo'

export default async function sitemap() {
  const base = 'https://www.akoorwood.com'
  const articles = await getPublishedArticles()
  return [
    { url: base + '/', changeFrequency: 'weekly', priority: 1 },
    { url: base + '/katalog', changeFrequency: 'weekly', priority: 0.9 },
    { url: base + '/koleksi', changeFrequency: 'weekly', priority: 0.8 },
    { url: base + '/kursi-makan-minimalis', changeFrequency: 'weekly', priority: 0.8 },
    { url: base + '/kursi-kafe-restoran', changeFrequency: 'weekly', priority: 0.8 },
    { url: base + '/custom', changeFrequency: 'weekly', priority: 0.8 },
    { url: base + '/tentang-kami', changeFrequency: 'monthly', priority: 0.8 },
    { url: base + '/workshop', changeFrequency: 'monthly', priority: 0.8 },
    ...(articles.length ? [{ url: base + '/artikel', changeFrequency: 'weekly', priority: 0.7 }] : []),
    ...articles.map(article => ({ url: base + '/artikel/' + encodeURIComponent(article.slug), lastModified: article.publishedAt, changeFrequency: 'monthly', priority: 0.7 })),
    ...categories.map(c=>({url:base+categoryUrl(c),changeFrequency:'weekly',priority:0.8})),
    ...products.map(product => ({
      url: base + '/produk/' + product.slug,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
  ]
}
