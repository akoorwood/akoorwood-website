import ResponsiveImage from './responsive-image'
import Link from 'next/link'
export default function ArticleSection({ articles = [] }) {
  return (
    <section id="artikel" aria-labelledby="artikel-heading" className="scroll-mt-24 bg-[#fdfdfc] py-10 sm:py-12 md:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        
        <h2 id="artikel-heading" className="text-2xl font-semibold tracking-tight text-[#27332f] md:text-3xl">Artikel &amp; Panduan</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-[#596761]">Temukan inspirasi, kenali karakter material, dan pelajari cara memilih serta merawat furniture untuk ruang Anda.</p>
        {articles.length > 0 ? (
          <>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {articles.slice(0, 4).map(article => (
                <article key={article.slug} className="min-w-0 overflow-hidden rounded-xl border border-[#e4e8e6] bg-white">
                  <Link prefetch={false} href={'/artikel/' + encodeURIComponent(article.slug)} className="flex h-full flex-col">
                    {article.image && <ResponsiveImage sizes="(min-width: 1200px) 270px, (min-width: 640px) 25vw, calc(50vw - 22px)" src={article.displayImage || article.image} alt={article.imageAlt || ''} loading="lazy" width={800} height={600} className="aspect-[4/3] w-full shrink-0 object-cover" />}
                    <div className="flex flex-1 flex-col p-3 sm:p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#a33b32]">{article.category}</p>
                      <h3 className="mt-2 text-sm font-semibold leading-snug sm:text-base text-[#27332f]">{article.title}</h3>
                      <p className="mt-3 hidden text-sm leading-relaxed text-[#596761] sm:line-clamp-3">{article.excerpt}</p>
                      <span className="mt-auto pt-4 text-sm font-semibold text-[#a33b32]">Baca artikel →</span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
            <div className="mt-6 text-center"><Link prefetch={false} href="/artikel" className="inline-block rounded-full border border-[#a33b32] px-6 py-3 text-sm font-semibold text-[#a33b32] transition-colors hover:!bg-[#a33b32] hover:!text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32]">Lihat Semua Artikel →</Link></div>
          </>
        ) : (
          <p className="mt-8 text-sm text-[#596761]">Artikel dan panduan sedang kami persiapkan.</p>
        )}
      </div>
    </section>
  )
}
