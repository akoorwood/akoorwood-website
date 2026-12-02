import { products } from '../lib/products'

export default function sitemap() {
  const base = 'https://www.akoorwood.com'
  return [
    { url: base + '/', changeFrequency: 'weekly', priority: 1 },
    { url: base + '/katalog', changeFrequency: 'weekly', priority: 0.9 },
    ...products.map(product => ({
      url: base + '/produk/' + product.slug,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
  ]
}
