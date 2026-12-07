import { getPublishedArticles } from '../lib/articles'
import ArticleSection from '../components/article-section'
import { products, formatPrice } from '../lib/products'
import SiteHeader from '../components/site-header'

const whatsapp = 'https://wa.me/6281226162778?text=Halo%20Admin%20Akoor%20Wood%20%F0%9F%91%8B%0A%0ASaya%20berkunjung%20dari%20website%20Akoor%20Wood.%20Saya%20ingin%20bertanya%20mengenai%20produk%20furniture%20yang%20tersedia.%0A%0AMohon%20informasinya.%20Terima%20kasih.'

export default async function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8f5f0] text-[#241b16]">
      <SiteHeader />

      <section id="home" className="relative isolate scroll-mt-24 overflow-hidden bg-[#405866] lg:bg-[#263b48] text-white mx-auto max-w-[1440px]">
        <img src="/akoorwood-hero-v2-1.webp" alt="Interior furniture Akoor Wood dengan kursi kayu dan meja samping" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[62%_center] sm:object-[center_72%] lg:hidden" />
        <img src="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/hero-desktop-natural-teak.webp" alt="Interior dengan kursi kayu dan meja samping" className="absolute inset-0 hidden h-full w-full object-cover object-center lg:block" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#172832]/95 via-[#172832]/70 via-40% to-transparent sm:from-[#172832]/95 sm:via-[#172832]/55 sm:via-45% sm:to-transparent lg:from-[#172832]/55 lg:via-[#172832]/10 lg:via-40% lg:to-transparent" />
        <div className="relative z-10 mx-auto flex min-h-[clamp(320px,65vw,370px)] max-w-7xl flex-col justify-center px-4 py-6 sm:min-h-[350px] sm:justify-center sm:px-7 sm:py-8 lg:min-h-[clamp(430px,39vw,560px)] lg:px-20">
          <div className="max-w-[58%] sm:max-w-[44%] lg:max-w-[43%]">
            <span className="mb-3 block h-1 w-12 rounded-full bg-[#c91420]" />
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/90 sm:text-xs lg:mb-4">Handcrafted Furniture</p>
            <h1 className="text-[clamp(1.25rem,4.5vw,2.2rem)] font-semibold leading-tight tracking-tight sm:text-3xl lg:text-[clamp(2.1rem,3.55vw,3.75rem)]">AKOOR WOOD</h1>
            <p className="mt-1 text-sm font-light sm:mt-3 sm:text-lg lg:mt-3 lg:text-xl">Dari Kayu Menjadi Cerita</p>
            <p className="mt-3 text-xs leading-relaxed sm:text-sm text-white/90 lg:mt-5 lg:max-w-[420px] lg:text-base">Furniture premium Jepara dengan karakter kayu alami, desain modern, dan sentuhan handmade workshop.</p>
            <div className="mt-4 flex flex-wrap gap-2 max-[400px]:flex-col max-[400px]:items-start lg:mt-7">
              <a href={whatsapp} target="_blank" rel="noreferrer" className="rounded-full bg-[#bd101b] px-4 py-3 text-center text-xs font-semibold text-white hover:bg-[#a30c16] lg:px-6 lg:text-sm">Hubungi WhatsApp</a>
              <a href="/katalog" className="rounded-full border border-white/90 bg-white/10 px-4 py-3 text-center text-xs font-semibold text-white hover:bg-white hover:text-[#35251c] lg:px-6 lg:text-sm">Lihat Katalog</a>
            </div>
          </div>
        </div>
      </section>

      

      <section id="about" className="mx-auto grid max-w-6xl scroll-mt-24 items-center gap-8 px-6 py-14 sm:py-16 md:grid-cols-2 md:gap-14 md:py-24">
        <figure>
          <img src="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/about-artisan-blue.webp" alt="Ilustrasi proses pengerjaan furnitur kayu oleh pengrajin" loading="lazy" className="h-auto w-full rounded-xl"/>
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
        <div className="relative isolate overflow-hidden min-h-[340px] sm:min-h-[360px] lg:min-h-[460px]">
          <picture className="absolute inset-0 lg:hidden">
            <source media="(min-width: 640px)" srcSet="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/contact-tablet-beige.webp" />
            <img src="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/contact-mobile-beige.webp" alt="" loading="lazy" decoding="async" className="h-full w-full object-contain min-[375px]:max-[400px]:object-contain min-[375px]:max-[400px]:w-full min-[375px]:max-[400px]:translate-x-[10%] object-bottom translate-x-[8%] sm:translate-x-[10%] [mask-image:linear-gradient(to_right,transparent,black_18%)] min-[375px]:max-[400px]:[mask-image:linear-gradient(to_right,transparent_12%,black_30%)] min-[375px]:max-[400px]:[-webkit-mask-image:linear-gradient(to_right,transparent_12%,black_30%)]" />
          </picture>
          <div className="absolute inset-y-0 right-0 hidden w-[70%] overflow-hidden lg:block">
            <div className="relative w-full h-full">
            <img src="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/contact-desktop-beige.webp" alt="" loading="lazy" decoding="async" width="1600" height="800" className="block h-full w-full object-cover object-right lg:object-[right_65%] [mask-image:linear-gradient(to_right,transparent_0%,black_45%)] sm:[mask-image:linear-gradient(to_right,transparent_0%,black_35%)]"/>
            </div>
          </div>
          <div className="relative mx-auto max-w-6xl px-4 py-6 max-sm:min-h-[max(340px,133.333vw)] min-[375px]:max-[400px]:min-h-[120vw] max-sm:flex max-sm:items-center sm:min-h-[66.667vw] sm:flex sm:items-center lg:min-h-0 lg:block sm:px-8 sm:py-8 lg:px-6 lg:py-12">
            <div className="max-w-[43%] sm:max-w-[43%]">
              <p className="text-xs max-sm:text-[max(0.75rem,3.4783vw)] font-semibold uppercase tracking-[0.25em] text-[#96382e]">Hubungi Kami</p>
              <h2 className="mt-2 sm:mt-4 text-[clamp(1rem,3.5vw,1.35rem)] max-sm:text-[max(1rem,4.6377vw)] font-semibold leading-tight tracking-tight sm:text-2xl lg:text-[42px] lg:leading-[1.2]">Ada Rencana untuk Ruang Anda?</h2>
              <p className="mt-3 sm:mt-5 text-xs max-sm:text-[max(0.75rem,3.4783vw)] sm:text-base leading-relaxed text-[#66564b]">Punya ide, kebutuhan, atau proyek furniture yang sedang Anda persiapkan? Kami ingin mendengarnya.</p>
              <div className="mt-3 sm:mt-8 border-l-2 border-[#bd101b] pl-4 max-sm:pl-[max(1rem,4.6377vw)]">
                <h3 className="text-sm max-sm:text-[max(0.875rem,4.058vw)] sm:text-xl font-semibold tracking-[0.12em]">AKOOR WOOD</h3>
                <p className="mt-2 text-xs max-sm:text-[max(0.75rem,3.4783vw)] sm:text-sm text-[#66564b]">Dari Kayu Menjadi Cerita</p>
              </div>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 sm:mt-8 inline-flex w-auto max-w-full items-center justify-center sm:w-auto rounded-full bg-[#bd101b] px-3 py-3 max-sm:px-[max(0.75rem,3.4783vw)] text-center text-xs max-sm:text-[max(0.75rem,3.4783vw)] sm:text-sm sm:py-3.5 sm:px-7 font-semibold text-white shadow-lg transition hover:bg-[#a30c16]"><span className="sm:hidden">Hubungi WhatsApp</span><span className="hidden sm:inline">Hubungi Kami via WhatsApp</span> <span className="ml-2" aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <div className="bg-[#f8efe2] px-4 py-4 text-center text-xs text-[#66564b]">
          <div className="mx-auto max-w-6xl">© 2026 Akoor Wood — Dari Kayu Menjadi Cerita</div>
        </div>
      </footer>
    </main>
  )
}
