import { products } from '../lib/products'
import { categories, categoryUrl } from '../lib/catalog-seo'

export default function sitemap() {
  const base = 'https://www.akoorwood.com'
  return [
    { url: base + '/', changeFrequency: 'weekly', priority: 1 },
    { url: base + '/katalog', changeFrequency: 'weekly', priority: 0.9 },
    { url: base + '/custom', changeFrequency: 'weekly', priority: 0.8 },
    { url: base + '/workshop', changeFrequency: 'monthly', priority: 0.8 },
    ...categories.map(c=>({url:base+categoryUrl(c),changeFrequency:'weekly',priority:0.8})),
    ...products.map(product => ({
      url: base + '/produk/' + product.slug,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
  ]
}
