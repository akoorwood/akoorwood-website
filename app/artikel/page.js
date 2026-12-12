import SiteHeader from '../../components/site-header'
import { getPublishedArticles } from '../../lib/articles'

export const metadata = { title: 'Artikel & Panduan Furniture', description: 'Inspirasi interior, material kayu, panduan memilih dan merawat furniture.', alternates: { canonical: '/artikel' }, openGraph: {title:'Artikel & Panduan Furniture',description:'Inspirasi interior, material kayu, panduan memilih dan merawat furniture.',url:'/artikel'}, twitter:{card:'summary',title:'Artikel & Panduan Furniture',description:'Inspirasi interior dan panduan furniture Akoor Wood.'} }

export default async function ArticlesPage() {
  const articles = await getPublishedArticles()
  return <main className="min-h-screen bg-[#faf7f2] text-[#4b3025]">
    <SiteHeader />
    <section className="mx-auto max-w-[1440px] px-3 py-10 sm:px-6 sm:py-12 md:px-10 lg:py-16">
      <p className="text-sm"><a href="/">Beranda</a> / Artikel</p>
      <h1 className="mt-6 font-serif text-3xl font-semibold sm:text-4xl">Artikel &amp; Panduan</h1>
      <p className="mt-4 text-[#66564b]">Inspirasi dan pengetahuan untuk memilih serta merawat furniture.</p>
      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
        {articles.map(a => <article key={a.slug} className="group overflow-hidden rounded-xl border border-[#eadfd3] bg-white transition-shadow duration-200 hover:shadow-md">
          <a href={'/artikel/'+encodeURIComponent(a.slug)} className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#96382e]">
            {a.image && <img src={a.image} alt={a.imageAlt || ''} width={800} height={600} loading="lazy" className="aspect-[4/3] w-full object-cover"/>}
            <div className="flex flex-1 flex-col p-3 sm:p-5"><p className="text-xs font-semibold text-[#96382e]">{a.category}</p><h2 className="mt-2 text-sm font-semibold leading-snug sm:text-lg">{a.title}</h2><p className="mt-3 line-clamp-2 text-xs leading-relaxed sm:line-clamp-3 sm:text-sm">{a.excerpt}</p><span className="mt-auto pt-4 text-xs font-semibold text-[#96382e] group-hover:underline sm:text-sm">Baca artikel <span aria-hidden="true">→</span></span></div>
          </a>
        </article>)}
      </div>
      {!articles.length && <p className="mt-6">Artikel sedang kami persiapkan.</p>}
    </section>
  </main>
}
