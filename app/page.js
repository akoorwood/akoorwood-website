import { getPublishedArticles } from '../lib/articles'
import ArticleSection from '../components/article-section'
import { products, formatPrice } from '../lib/products'
import SiteHeader from '../components/site-header'

const whatsapp = 'https://wa.me/6281226162778?text=Halo%20Admin%20Akoor%20Wood%20%F0%9F%91%8B%0A%0ASaya%20berkunjung%20dari%20website%20Akoor%20Wood.%20Saya%20ingin%20bertanya%20mengenai%20produk%20furniture%20yang%20tersedia.%0A%0AMohon%20informasinya.%20Terima%20kasih.'

export default async function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8f5f0] text-[#241b16]">
      <SiteHeader />

      <section id="home" className="relative isolate scroll-mt-24 overflow-hidden bg-[#405866] lg:bg-[#4a3024] text-white md:mx-auto md:max-w-[1440px]">
        <img
          src="/akoorwood-hero-v2-1.webp"
          alt="Interior furniture Akoor Wood dengan kursi kayu dan meja samping"
          className="block h-auto w-full object-cover object-[right_65%] max-md:object-[right_75%] max-md:aspect-[2/1] md:absolute md:inset-0 md:h-full md:object-cover lg:absolute lg:inset-0 lg:h-full lg:object-cover lg:object-[center_72%]"
        />
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#1c130e]/75 via-[#271a12]/40 to-[#271a12]/10 md:from-[#1c130e]/60 md:via-[#271a12]/25 md:to-transparent" />
        <div className="relative z-10 flex items-center px-5 py-5 sm:px-8 md:py-8 md:px-10 md:min-h-[440px] lg:min-h-[clamp(480px,44vw,620px)] lg:px-20 lg:py-10">
          <div className="mx-auto w-full max-w-7xl">
            <div className="max-w-xl md:max-w-[48%] lg:max-w-[48%]">
              <span className="mb-3 md:mb-4 block h-1 w-12 rounded-full bg-[#c91420] sm:mb-5 sm:h-1.5 sm:w-16 md:mb-7 md:w-20" />
              <p className="mb-2 md:mb-3 block text-[10px] font-semibold uppercase tracking-[0.24em] text-white/85 sm:text-xs md:mb-4 md:text-xs md:tracking-[0.34em]">Handcrafted Furniture</p>
              <h1 className="text-[clamp(1.65rem,7.5vw,2.25rem)] font-semibold leading-[1.02] tracking-tight sm:text-5xl md:text-4xl lg:text-[clamp(2.5rem,4.3vw,4.5rem)]">AKOOR WOOD</h1>
              <p className="mt-2 md:mt-3 text-base md:text-lg font-light tracking-wide sm:text-xl md:mt-6 lg:text-[clamp(1.25rem,2vw,1.8rem)]">Dari Kayu Menjadi Cerita</p>
              <p className="mt-2 md:mt-3 max-w-sm text-sm leading-relaxed text-white/90 sm:text-base md:mt-5 lg:text-[clamp(1rem,1.25vw,1.125rem)]">
                Furniture premium Jepara dengan karakter kayu alami, desain modern, dan sentuhan handmade workshop.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 md:mt-6 md:gap-3 sm:mt-7 lg:mt-7 md:gap-4">
                <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-[#bd101b] px-3 py-3 text-xs sm:px-5 sm:text-sm font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:bg-[#a30c16] md:px-8 md:py-4 md:text-base">
                  Hubungi WhatsApp
                </a>
                <a href="/katalog" className="rounded-full border border-white/90 bg-white/10 px-3 py-3 text-xs sm:px-5 sm:text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white hover:text-[#35251c] md:px-8 md:py-4 md:text-base">
                  Lihat Katalog
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      <section id="about" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-8 px-6 py-14 sm:py-16 md:grid-cols-2 md:gap-14 md:py-24">
        <figure>
          <img src="/akoorwood-about-v2.webp" alt="Ilustrasi proses pengerjaan furnitur kayu oleh pengrajin" loading="lazy" className="h-auto w-full rounded-xl"/>
          <figcaption className="mt-2 text-xs text-[#806e61]">Ilustrasi proses pengerjaan furnitur kayu.</figcaption>
        </figure>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#96382e]">Tentang Akoor Wood</p>
          <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#6f392b] md:text-4xl">Dari Kayu Menjadi Cerita</h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-[#66564b]">
            <p>Berawal dari Jepara, Akoor Wood menghadirkan furnitur yang mempertemukan karakter alami kayu dengan keterampilan pengrajin dan kebutuhan ruang masa kini.</p>
            <p>Dari kursi makan dan meja hingga sofa serta furnitur custom, kami memperhatikan pemilihan material, konstruksi, kenyamanan dan detail finishing dalam setiap pengerjaan.</p>
            <p>Bagi kami, furnitur bukan sekadar pengisi ruangan. Kami ingin setiap karya memiliki fungsi, karakter dan nilai yang dapat dinikmati dalam kehidupan sehari-hari.</p>
          </div>
          <a href="/workshop" className="mt-6 inline-flex items-center gap-2 border-b border-[#96382e] pb-1 text-sm font-semibold text-[#96382e] hover:text-[#6f392b]">Kenali proses pengerjaan kami <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section id="produk" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
        <div id="catalog" className="scroll-mt-28 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66e50]">Pilihan Akoor Wood</p>
          <h2 className="mt-3 text-4xl font-semibold text-[#6f392b]">Produk Unggulan</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-[#66564b]">Furniture dengan desain modern, karakter kayu alami, dan pengerjaan penuh perhatian.</p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4 lg:gap-5">
          {products.slice(0,8).map(product => (
            <article key={product.sku} className="flex flex-col overflow-hidden rounded-xl border border-[#eadfd3] bg-white shadow-sm">
              <a href={'/produk/'+product.slug}><img src={product.images[0]} alt={product.seoTitle} width={1080} height={1350} loading="lazy" className="aspect-[4/5] w-full object-contain bg-[#f8f5f0]" /></a>
              <div className="flex flex-1 flex-col p-3 sm:p-5">
                <p className="text-xs text-[#806e61]">{product.category}<span className="block whitespace-nowrap">{product.sku}</span></p>
                <h3 className="mt-2 text-base font-semibold text-[#39291f] sm:text-xl"><a href={'/produk/'+product.slug}>{product.name}</a></h3>
                <p className="mt-2 text-sm font-semibold text-[#6f392b] sm:text-lg">{formatPrice(product.price)}</p>
                <div className="mt-auto pt-4"><a href={'/produk/'+product.slug} className="block rounded-lg bg-[#bd101b] px-2 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#a30c16] sm:text-sm">Lihat Detail</a></div>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center"><a href="/katalog" className="inline-block rounded-lg border border-[#96382e] px-6 py-3 font-semibold text-[#96382e] hover:bg-[#f5ede3]">Lihat Semua Produk</a></div>
      </section>

      <ArticleSection articles={(await getPublishedArticles()).slice(0, 3)} />

      <footer id="contact" className="mx-auto max-w-[1440px] scroll-mt-24 overflow-hidden bg-[#f8efe2] text-[#493025]">
        <div className="relative isolate overflow-hidden md:min-h-[440px] lg:min-h-[540px]">
          <div className="relative overflow-hidden md:absolute md:bottom-0 md:right-0 md:h-full md:w-[64%] lg:w-auto lg:aspect-[2/1]">
            <div className="relative ml-[-10%] w-[110%] sm:ml-[-10%] sm:w-[110%] md:ml-0 md:w-full md:h-full">
            <img src="/akoorwood-contact-v2.webp" alt="" loading="lazy" decoding="async" width="1600" height="800" className="block h-auto w-full md:h-full md:w-full md:object-cover md:object-right md:[mask-image:linear-gradient(to_right,transparent,black_30%)] lg:object-contain lg:[mask-image:linear-gradient(to_right,transparent_0%,transparent_8%,black_42%)]"/>
            <div className="absolute left-[27%] top-[7%] w-[32%] md:left-[5%] md:top-[10%] md:w-[42%] lg:left-[27%] lg:top-[7%] lg:w-[32%]">
              <svg viewBox="0 0 300 190" className="h-auto w-full" role="img" aria-label="Hai! Ada yang bisa kami bantu?">
                <path d="M35 42 C70 10 190 8 247 37 C290 60 291 116 250 141 C253 153 269 163 290 165 C263 171 238 164 219 153 C159 174 62 161 31 127 C5 98 9 65 35 42Z" fill="#fff0d5"/>
                <path d="M23 37 L8 30 M37 24 L25 9 M51 19 L48 3" stroke="#efb63e" strokeWidth="4" strokeLinecap="round" fill="none"/>
                <g fill="#4b3025" fontSize="25" fontWeight="500" textAnchor="middle" transform="rotate(-2 150 90)">
                  <text x="150" y="66">Hai! 👋</text>
                  <text x="150" y="96">Ada yang bisa</text>
                  <text x="150" y="126">kami bantu?</text>
                </g>
              </svg>
            </div>
            </div>
          </div>
          <div className="relative mx-auto max-w-6xl px-5 py-5 sm:px-10 sm:py-10 md:px-10 md:py-12 lg:px-6 lg:py-20">
            <div className="max-w-lg md:max-w-[42%] lg:max-w-[40%]">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#96382e]">Hubungi Kami</p>
              <h2 className="mt-2 md:mt-4 text-[clamp(1.4rem,6vw,1.875rem)] font-semibold leading-tight tracking-tight md:text-3xl lg:text-[42px]">Ada Rencana untuk Ruang Anda?</h2>
              <p className="mt-3 md:mt-5 text-sm md:text-base leading-relaxed text-[#66564b]">Punya ide, kebutuhan, atau proyek furniture yang sedang Anda persiapkan? Kami ingin mendengarnya.</p>
              <div className="mt-4 md:mt-8 border-l-2 border-[#bd101b] pl-5">
                <h3 className="text-lg md:text-xl font-semibold tracking-[0.12em]">AKOOR WOOD</h3>
                <p className="mt-2 text-sm text-[#66564b]">Dari Kayu Menjadi Cerita</p>
              </div>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 md:mt-8 inline-flex w-full max-w-full items-center justify-center sm:w-auto rounded-full bg-[#bd101b] px-5 py-3.5 text-center text-sm sm:px-7 font-semibold text-white shadow-lg transition hover:bg-[#a30c16]">Hubungi Kami via WhatsApp <span className="ml-2" aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <div className="bg-[#f8efe2] px-6 py-5 text-center text-xs text-[#66564b]">
          <div className="mx-auto max-w-6xl">© 2026 Akoor Wood — Dari Kayu Menjadi Cerita</div>
        </div>
      </footer>
    </main>
  )
}
