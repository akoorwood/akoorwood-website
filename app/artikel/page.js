import SiteHeader from '../../components/site-header'
import { getPublishedArticles } from '../../lib/articles'

export const metadata = { title: 'Artikel & Panduan Furniture', description: 'Inspirasi interior, material kayu, panduan memilih dan merawat furniture.', alternates: { canonical: '/artikel' }, openGraph: {title:'Artikel & Panduan Furniture',description:'Inspirasi interior, material kayu, panduan memilih dan merawat furniture.',url:'/artikel'}, twitter:{card:'summary',title:'Artikel & Panduan Furniture',description:'Inspirasi interior dan panduan furniture Akoor Wood.'} }

export default async function ArticlesPage() {
  const articles = await getPublishedArticles()
  return <main className="min-h-screen bg-[#faf7f2] text-[#4b3025]">
    <SiteHeader />
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm"><a href="/">Beranda</a> / Artikel</p>
      <h1 className="mt-6 text-4xl font-semibold">Artikel &amp; Panduan</h1>
      <p className="mt-4 text-[#66564b]">Inspirasi dan pengetahuan untuk memilih serta merawat furniture.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map(a => <article key={a.slug} className="overflow-hidden rounded-xl border border-[#eadfd3] bg-white">
          <a href={'/artikel/'+encodeURIComponent(a.slug)} className="block">
            {a.image && <img src={a.image} alt={a.imageAlt || ''} width={800} height={600} loading="lazy" className="aspect-[4/3] w-full object-cover"/>}
            <div className="p-5"><p className="text-xs font-semibold text-[#96382e]">{a.category}</p><h2 className="mt-2 text-xl font-semibold">{a.title}</h2><p className="mt-3 text-sm leading-relaxed">{a.excerpt}</p></div>
          </a>
        </article>)}
      </div>
      {!articles.length && <p className="mt-6">Artikel sedang kami persiapkan.</p>}
    </section>
  </main>
}
