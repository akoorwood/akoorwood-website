import { notFound } from 'next/navigation'
import SiteHeader from '../../../components/site-header'
import { getPublishedArticle } from '../../../lib/articles'

export async function generateMetadata({ params }) {
  const a = await getPublishedArticle(params.slug)
  if (!a) return { title: 'Artikel tidak ditemukan', robots: { index: false } }
  return { title: a.title + ' | Akoor Wood', description: a.excerpt, alternates: { canonical: '/artikel/' + encodeURIComponent(a.slug) } }
}
export default async function ArticlePage({ params }) {
  const a = await getPublishedArticle(params.slug)
  if (!a) notFound()
  return <main className="min-h-screen bg-[#faf7f2] text-[#4b3025]">
    <SiteHeader />
    <article className="mx-auto max-w-3xl px-6 py-16">
      <a href="/artikel" className="text-sm text-[#96382e]">← Semua Artikel</a>
      <p className="mt-8 text-xs font-semibold uppercase tracking-wider">{a.category}</p>
      <h1 className="mt-3 text-4xl font-semibold">{a.title}</h1>
      <p className="mt-4 text-lg text-[#66564b]">{a.excerpt}</p>
      {a.image && <img src={a.image} alt={a.imageAlt || ''} width={800} height={600} className="mt-8 w-full rounded-xl"/>}
      <div className="mt-8 space-y-5 leading-relaxed">{a.paragraphs.map((p,i)=><p key={i}>{p}</p>)}</div>
      <a href="/katalog" className="mt-10 inline-block rounded-full border border-[#96382e] px-6 py-3 text-[#96382e]">Jelajahi Katalog</a>
    </article>
  </main>
}
