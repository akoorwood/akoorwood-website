import ResponsiveImage from '../../components/responsive-image'
import Link from 'next/link'
import SiteHeader from '../../components/site-header'
import { getPublishedArticles } from '../../lib/articles'

export const metadata = { title: 'Artikel & Panduan Furniture', description: 'Inspirasi interior, material kayu, panduan memilih dan merawat furniture.', alternates: { canonical: '/artikel' }, openGraph: {title:'Artikel & Panduan Furniture',description:'Inspirasi interior, material kayu, panduan memilih dan merawat furniture.',url:'/artikel'}, twitter:{card:'summary',title:'Artikel & Panduan Furniture',description:'Inspirasi interior dan panduan furniture Akoor Wood.'} }

export default async function ArticlesPage() {
  const articles = await getPublishedArticles()
  return <main className="min-h-screen bg-[#fdfdfc] text-[#27332f]">
    <SiteHeader />
    <section className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
      <p className="text-sm"><Link prefetch={false} href="/">Beranda</Link> / Artikel</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Artikel &amp; Panduan</h1>
      <p className="mt-4 text-[#596761]">Inspirasi dan pengetahuan untuk memilih serta merawat furniture.</p>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 sm:grid-cols-3 md:grid-cols-4">
        {articles.map((a,i) => <article key={a.slug} className="group overflow-hidden rounded-xl border border-[#e4e8e6] bg-white transition-shadow duration-200 hover:shadow-md">
          <Link prefetch={false} href={'/artikel/'+encodeURIComponent(a.slug)} className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#96382e]">
            {a.image && <ResponsiveImage sizes="(min-width: 1200px) 270px, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, calc(50vw - 22px)" src={a.displayImage || a.image} alt={a.imageAlt || ''} width={800} height={600} loading={i<2?"eager":"lazy"} fetchPriority={i===0?"high":"auto"} decoding="async" className="aspect-[4/3] w-full object-cover"/>}
            <div className="flex flex-1 flex-col p-3 sm:p-5"><p className="text-xs font-semibold text-[#a33b32]">{a.category}</p><h2 className="mt-2 text-sm font-semibold leading-snug sm:text-lg">{a.title}</h2><p className="mt-3 line-clamp-2 text-xs leading-relaxed sm:line-clamp-3 sm:text-sm">{a.excerpt}</p><span className="mt-auto pt-4 text-xs font-semibold text-[#a33b32] group-hover:underline sm:text-sm">Baca artikel <span aria-hidden="true">→</span></span></div>
          </Link>
        </article>)}
      </div>
      {!articles.length && <p className="mt-6">Artikel sedang kami persiapkan.</p>}
    </section>
  </main>
}
