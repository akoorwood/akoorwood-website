export default function ArticleSection({ articles = [] }) {
  return (
    <section id="artikel" aria-labelledby="artikel-heading" className="scroll-mt-24 bg-[#faf7f2] px-6 py-14 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9a725d]">Inspirasi &amp; Pengetahuan</p>
        <h2 id="artikel-heading" className="mt-3 text-3xl font-semibold text-[#4b3025] md:text-4xl">Artikel &amp; Panduan</h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-[#66564b]">Temukan inspirasi, kenali karakter material, dan pelajari cara memilih serta merawat furniture untuk ruang Anda.</p>
        {articles.length > 0 ? (
          <>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 3).map(article => (
                <article key={article.slug} className="overflow-hidden rounded-xl border border-[#eadfd3] bg-white">
                  <a href={'/artikel/' + encodeURIComponent(article.slug)} className="block">
                    {article.image && <img src={article.image} alt={article.imageAlt || ''} loading="lazy" width={800} height={600} className="aspect-[4/3] w-full object-cover" />}
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#96382e]">{article.category}</p>
                      <h3 className="mt-2 text-xl font-semibold text-[#4b3025]">{article.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#66564b]">{article.excerpt}</p>
                      <span className="mt-4 inline-block text-sm font-semibold text-[#96382e]">Baca artikel →</span>
                    </div>
                  </a>
                </article>
              ))}
            </div>
            <div className="mt-8 text-center"><a href="/artikel" className="inline-block rounded-full border border-[#96382e] px-6 py-3 text-sm font-semibold text-[#96382e] hover:bg-[#f5ede3]">Lihat Semua Artikel →</a></div>
          </>
        ) : (
          <p className="mt-8 text-sm text-[#66564b]">Artikel dan panduan sedang kami persiapkan.</p>
        )}
      </div>
    </section>
  )
}
