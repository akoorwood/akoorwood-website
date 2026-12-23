export default function ArticleSection({ articles = [] }) {
  return (
    <section id="artikel" aria-labelledby="artikel-heading" className="scroll-mt-24 bg-[#fdfdfc] px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-[1280px]">
        
        <h2 id="artikel-heading" className="text-2xl font-semibold tracking-tight text-[#27332f] md:text-3xl">Artikel &amp; Panduan</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#596761]">Temukan inspirasi, kenali karakter material, dan pelajari cara memilih serta merawat furniture untuk ruang Anda.</p>
        {articles.length > 0 ? (
          <>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-3 sm:p-5 lg:grid-cols-4">
              {articles.slice(0, 4).map(article => (
                <article key={article.slug} className="overflow-hidden rounded-xl border border-[#e4e8e6] bg-white">
                  <a href={'/artikel/' + encodeURIComponent(article.slug)} className="block">
                    {article.image && <img src={article.displayImage || article.image} alt={article.imageAlt || ''} loading="lazy" width={800} height={600} className="aspect-[4/3] w-full object-cover" />}
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#a33b32]">{article.category}</p>
                      <h3 className="mt-2 text-base font-semibold text-[#27332f]">{article.title}</h3>
                      <p className="mt-3 hidden text-sm leading-relaxed sm:block text-[#596761]">{article.excerpt}</p>
                      <span className="mt-4 inline-block text-sm font-semibold text-[#a33b32]">Baca artikel →</span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center"><a href="/artikel" className="inline-block rounded-full border border-[#a33b32] px-6 py-3 text-sm font-semibold text-[#a33b32] hover:bg-[#eaf1f3]">Lihat Semua Artikel →</a></div>
          </>
        ) : (
          <p className="mt-8 text-sm text-[#596761]">Artikel dan panduan sedang kami persiapkan.</p>
        )}
      </div>
    </section>
  )
}
