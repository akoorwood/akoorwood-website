import 'server-only'
import { cache } from 'react'

const revisedCovers = new Set(["cara-merawat-furnitur-kayu-jati","furnitur-custom-vs-siap-pakai","kesalahan-membersihkan-furnitur-kayu","keunggulan-kayu-jati-untuk-furnitur","keunikan-serat-kayu-alami","melindungi-furnitur-kayu-dari-kelembapan","menata-ruang-tamu-kecil","mengenal-konsep-interior-japandi","panduan-ukuran-meja-makan","perbedaan-kayu-jati-dan-mahoni"])

export const getPublishedArticles = cache(async function () {
  const base = process.env.SUPABASE_URL
  const key = process.env.SUPABASE_PUBLISHABLE_KEY
  if (!base || !key) throw new Error('Article database configuration missing')
  const url = new URL('/rest/v1/articles', base)
  url.searchParams.set('select', 'slug,title,excerpt,paragraphs,image,image_alt,published_at,article_categories(name)')
  url.searchParams.set('status', 'eq.published')
  url.searchParams.set('published_at', 'lte.' + new Date().toISOString())
  url.searchParams.set('order', 'published_at.desc,slug.asc')
  const response = await fetch(url, { headers: { apikey: key }, next: { revalidate: 60 } })
  if (!response.ok) throw new Error('Article database request failed: ' + response.status)
  const rows = await response.json()
  return rows.map(a => ({ slug:a.slug,title:a.title,excerpt:a.excerpt,paragraphs:a.paragraphs,image:a.image,displayImage:a.slug === 'cara-memilih-kursi-makan' ? '/v3-article-kursi-makan.webp' : revisedCovers.has(a.slug) ? '/v3-article-covers/'+a.slug+'.webp' : a.image,imageAlt:a.image_alt,publishedAt:a.published_at,category:a.article_categories?.name || '' }))
})
export async function getPublishedArticle(slug) {
  return (await getPublishedArticles()).find(a => a.slug === slug)
}
