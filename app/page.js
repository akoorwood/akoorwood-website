import { getPublishedArticles } from '../lib/articles'
import ArticleSection from '../components/article-section'
import { products, formatPrice } from '../lib/products'
import { categoryUrl } from '../lib/catalog-seo'
import SiteHeader from '../components/site-header'
import { FavoriteButton } from '../components/favorites'

const whatsapp='https://wa.me/6281226162778?text='+encodeURIComponent('Halo Admin Akoor Wood, saya ingin berkonsultasi mengenai kebutuhan furniture.')
const bySku=sku=>products.find(p=>p.sku===sku)
const groups=[['Kursi Makan','/v3-category-dining.webp'],['Kursi Santai','/v3-category-lounge.webp'],['Kursi Bar','/v3-category-bar.webp'],['Meja','/v3-category-table.webp']]
const featured=['AW-001','AW-006','AW-003','AW-002','AW-013','AW-008','AW-004','AW-014'].map(bySku).filter(Boolean)
const shell='mx-auto max-w-[1344px] px-4 sm:px-6 lg:px-8'
const action='inline-flex items-center justify-center rounded-lg bg-[#a33b32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#873027] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32]'
const secondary='inline-flex items-center justify-center rounded-lg border border-[#a33b32] bg-white px-5 py-3 text-sm font-semibold text-[#a33b32] transition hover:bg-[#faf1ef]'
function ProductCard({product:p}){
 return <article className="group min-w-0">
  <div className="relative overflow-hidden rounded-xl border border-[#e7e9e7] bg-[#f7f8f7]">
   <a href={'/produk/'+p.slug} className="block"><img src={p.images[0]} alt={p.seoTitle||p.name} width={1080} height={1350} loading="lazy" className="aspect-[4/5] w-full object-contain transition duration-300 group-hover:scale-[1.025]"/></a>
   <FavoriteButton sku={p.sku} name={p.name}/>
  </div>
  <div className="px-1 pt-3">
   <p className="text-xs text-[#67736e]">{p.category}</p>
   <h3 className="mt-1 text-sm font-semibold leading-snug sm:text-base"><a href={'/produk/'+p.slug} className="hover:text-[#a33b32]">{p.name}</a></h3>
   <p className="mt-1 text-sm font-semibold text-[#a33b32] sm:text-base">{formatPrice(p.price)}<span className="ml-1 text-xs font-normal text-[#67736e]">/ unit</span></p>
  </div>
 </article>
}
export default async function HomePage(){
 const articles=(await getPublishedArticles()).slice(0,4)
 return <main className="min-h-screen bg-[#fdfdfc] text-[#27332f]">
  <SiteHeader/>
  <div className={shell}>
   <section id="home" className="relative isolate mt-4 flex aspect-[2/1] min-h-[144px] scroll-mt-36 overflow-hidden rounded-2xl bg-[#c5dce9] sm:mt-6 sm:min-h-[320px] lg:min-h-[440px]">
    <img src="/v3-hero-blue-final.webp" alt="Kursi santai kayu jati dengan jok krem dan nakas dengan dua buku di ruang bernuansa biru" width={1774} height={887} fetchPriority="high" className="pointer-events-none absolute inset-0 -z-10 block h-full w-full object-cover object-right"/>
    <div className="relative z-10 flex w-[45%] min-w-0 flex-col items-start justify-center self-center pl-3 sm:w-[43%] sm:px-6 sm:py-6 md:px-8 lg:px-10 lg:py-9 xl:px-12">
     <p className="text-[8px] font-semibold uppercase tracking-[.12em] text-[#98352c] min-[400px]:text-[10px] sm:text-[11px] lg:text-xs">Furnitur Jepara</p>
     <h1 className="mt-1 max-w-[510px] text-[clamp(0.95rem,4.4vw,1.75rem)] font-semibold leading-[1.08] tracking-[-.045em] sm:mt-2 sm:text-[clamp(1.55rem,3.6vw,3.5rem)] lg:mt-3">Hidupkan ruang Anda dengan furnitur jati.</h1>
     <p className="mt-3 hidden max-w-[430px] text-xs leading-relaxed text-[#394b49] sm:block md:text-sm lg:mt-4 lg:text-base">Temukan furnitur kayu jati untuk rumah, kafe, restoran, dan proyek Anda. Pilih desain favorit atau konsultasikan kebutuhan custom.</p>
     <div className="mt-2 flex flex-wrap items-center gap-1 sm:mt-4 sm:gap-2 lg:mt-5">
      <a href="/katalog" className="inline-flex items-center justify-center rounded-md bg-[#a33b32] px-2 py-2 text-[10px] font-semibold leading-none text-white transition hover:bg-[#873027] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32] min-[400px]:px-3 min-[400px]:text-xs sm:min-h-10 sm:rounded-lg sm:px-3 sm:py-2.5 lg:min-h-11 lg:px-5 lg:py-3 lg:text-sm"><span className="sm:hidden">Lihat katalog</span><span className="hidden sm:inline">Jelajahi Katalog</span><span className="ml-1 sm:ml-2" aria-hidden="true">→</span></a>
      <a href="/custom" className="inline-flex items-center justify-center rounded-md border border-[#a33b32] bg-white/90 px-2 py-1.5 text-[10px] font-semibold leading-none text-[#a33b32] transition hover:bg-[#faf1ef] min-[400px]:px-3 min-[400px]:text-xs sm:min-h-10 sm:rounded-lg sm:px-3 sm:py-2.5 lg:min-h-11 lg:px-5 lg:py-3 lg:text-sm"><span className="sm:hidden">Custom</span><span className="hidden sm:inline">Custom Furniture</span></a>
     </div>
    </div>
   </section>
   <section aria-label="Kategori furnitur" className="py-8 sm:py-12">
    <div className="mb-5 flex items-baseline justify-between gap-3"><h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Pilih kategori</h2><a href="/katalog" className="shrink-0 text-xs font-semibold text-[#a33b32] sm:text-sm">Semua produk →</a></div>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">{groups.map(([label,image])=>{return <a key={label} href={categoryUrl(label)} className="group flex min-w-0 items-center gap-2 overflow-hidden rounded-xl border border-[#e5e9e7] bg-[#f4f6f5] p-2 transition hover:border-[#a33b32] sm:flex-col sm:gap-0 sm:p-3 lg:flex-row lg:gap-3"><img src={image} alt={label} loading="lazy" width={512} height={512} className="aspect-square w-[42%] shrink-0 rounded-lg object-cover sm:w-full lg:aspect-square lg:w-[48%]"/><div className="min-w-0 sm:py-2"><h3 className="text-sm font-semibold leading-snug sm:text-base">{label}</h3><span className="mt-1 block text-xs text-[#66736e]">{products.filter(p=>p.category===label).length} produk</span><span className="mt-2 hidden text-xs font-semibold text-[#a33b32] lg:block">Lihat pilihan →</span></div></a>})}</div>
   </section>
   <section id="produk" className="scroll-mt-36 border-t border-[#e4e8e6] py-8 sm:py-12">
    <div id="catalog" className="scroll-mt-36 flex flex-wrap items-end justify-between gap-3"><div><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Pilihan furnitur untuk Anda</h2><p className="mt-2 text-sm leading-relaxed text-[#65726c]">Bandingkan model, harga, dan spesifikasi sebelum menentukan pilihan.</p></div><a href="/katalog" className="text-sm font-semibold text-[#a33b32] hover:underline">Lihat semua produk →</a></div>
    <div className="mt-6 grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-4 sm:gap-x-5 sm:gap-y-8">{featured.map(p=><ProductCard key={p.sku} product={p}/>)}</div>
   </section>
   <section className="border-t border-[#e4e8e6] py-8 sm:py-12">
    <div className="flex items-baseline justify-between gap-3"><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Temukan sesuai kebutuhan ruang</h2><a href="/koleksi" className="hidden shrink-0 text-sm font-semibold text-[#a33b32] sm:block">Semua koleksi →</a></div>
    <div className="mt-6 grid gap-4 md:grid-cols-2 md:gap-6">
     <a href="/kursi-makan-minimalis" className="group grid overflow-hidden rounded-2xl border border-[#e4e8e6] bg-[#f0f3f4] sm:grid-cols-[43%_57%] md:grid-cols-[45%_55%]"><div className="flex flex-col justify-center p-6"><h3 className="text-xl font-semibold leading-tight sm:text-2xl">Kursi makan untuk rumah</h3><p className="mt-2 text-sm leading-relaxed text-[#56645f]">Lengkapi ruang makan dengan model dan warna pilihan Anda.</p><span className="mt-4 text-sm font-semibold text-[#a33b32]">Jelajahi koleksi →</span></div><img src="/v3-room-dining.webp" alt="Inspirasi ruang makan dengan kursi kayu jati" loading="lazy" width={1024} height={1024} className="block aspect-square h-auto w-full self-center object-contain"/></a>
     <a href="/kursi-kafe-restoran" className="group grid overflow-hidden rounded-2xl border border-[#e4e8e6] bg-[#eef3ef] sm:grid-cols-[43%_57%] md:grid-cols-[45%_55%]"><div className="flex flex-col justify-center p-6"><h3 className="text-xl font-semibold leading-tight sm:text-2xl">Kafe &amp; restoran</h3><p className="mt-2 text-sm leading-relaxed text-[#56645f]">Furnitur untuk kebutuhan interior dan pengadaan proyek.</p><span className="mt-4 text-sm font-semibold text-[#a33b32]">Jelajahi koleksi →</span></div><img src="/v3-room-cafe.webp" alt="Inspirasi interior kafe dan restoran" loading="lazy" width={1024} height={1024} className="block aspect-square h-auto w-full self-center object-contain"/></a>
    </div>
   </section>
   <section className="my-5 grid overflow-hidden rounded-2xl bg-[#f2f5f3] md:grid-cols-2 sm:my-8">
    <img src="/v3-room-custom.webp" alt="Ilustrasi konsultasi furnitur dengan sampel kain dan finishing kayu" loading="lazy" width={1200} height={1200} className="block h-auto w-full object-contain bg-[#e8eeef]"/>
    <div className="flex flex-col items-start justify-center p-7 sm:p-10 lg:p-12"><h2 className="text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">Ruang Anda, pilihan Anda.</h2><p className="mt-3 max-w-md text-sm leading-relaxed text-[#56645f] sm:text-base">Punya ukuran, warna kayu, atau jenis jok tertentu? Diskusikan kebutuhan furnitur Anda bersama kami, mulai dari satuan hingga proyek.</p><a href="/custom" className={action+' mt-6'}>Eksplorasi Custom Furniture →</a></div>
   </section>
   <section id="about" className="grid scroll-mt-36 items-center gap-6 border-b border-[#e4e8e6] py-10 sm:py-14 md:grid-cols-[1fr_1fr] md:gap-12">
    <div><h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Dari Jepara, untuk ruang Anda.</h2><p className="mt-4 max-w-lg leading-relaxed text-[#596761]">Akoor Wood mempertemukan karakter alami kayu dengan keterampilan pengrajin dan desain masa kini. Kami membantu Anda memilih furnitur sesuai fungsi, ukuran, dan kebutuhan ruang.</p><div className="mt-5 flex flex-wrap gap-4 text-sm font-semibold text-[#a33b32]"><a href="/tentang-kami" className="hover:underline">Tentang Akoor Wood →</a><a href="/workshop" className="hover:underline">Lihat workshop →</a></div></div>
    <figure><img src="/v3-room-workshop.webp" alt="Ilustrasi pengrajin mengerjakan furnitur kayu" loading="lazy" width={1200} height={1200} className="block h-auto w-full rounded-xl object-contain"/><figcaption className="mt-2 text-xs text-[#69736e]">Ilustrasi proses pengerjaan furnitur kayu.</figcaption></figure>
   </section>
  </div>
  <ArticleSection articles={articles}/>
  <footer id="contact" className="scroll-mt-36 border-t border-[#e4e8e6] bg-[#f8faf9] text-[#27332f]">
   <div className={shell+' pt-9 sm:pt-12'}>
    <div className="flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#eaf1f3] px-6 py-7 sm:px-8 sm:py-8 md:flex-row md:items-center">
     <div><h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Ada rencana untuk ruang Anda?</h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-[#50605d]">Diskusikan pilihan furnitur, kebutuhan custom, harga, dan pengiriman bersama kami.</p></div>
     <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={action+' shrink-0'}>Hubungi WhatsApp <span className="ml-2" aria-hidden="true">↗</span></a>
    </div>
    <div className="grid grid-cols-2 gap-x-5 gap-y-8 py-9 sm:gap-8 sm:py-12 md:grid-cols-[1.4fr_1fr_1fr]">
     <div className="col-span-2 md:col-span-1"><a href="/" aria-label="Akoor Wood, beranda" className="inline-flex items-center gap-2.5"><img src="/akoor-logo-transparant.png" alt="" width={40} height={40} className="h-10 w-10 object-contain"/><span className="text-lg font-bold tracking-[.08em] text-[#a33b32]">AKOOR WOOD</span></a><p className="mt-3 max-w-xs text-sm leading-relaxed text-[#57645f]">Furnitur kayu jati dari Jepara untuk rumah, kafe, restoran, dan berbagai kebutuhan proyek.</p><p className="mt-3 text-xs font-medium text-[#65726c]">Jepara, Indonesia</p></div>
     <div><h3 className="text-sm font-semibold text-[#27332f]">Jelajahi Akoor</h3><div className="mt-4 grid gap-3 text-sm text-[#56645f]">{[['Katalog','/katalog'],['Koleksi','/koleksi'],['Custom Furniture','/custom'],['Artikel & Panduan','/artikel'],['Tentang Kami','/tentang-kami']].map(([l,h])=><a key={h} href={h} className="hover:text-[#a33b32]">{l}</a>)}</div></div>
     <div><h3 className="text-sm font-semibold text-[#27332f]">Layanan Pembeli</h3><div className="mt-4 grid gap-3 text-sm text-[#56645f]"><a href="/keranjang" className="hover:text-[#a33b32]">Keranjang penawaran</a><a href="/katalog?favorit=1#catalog-results" className="hover:text-[#a33b32]">Produk favorit</a><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-[#a33b32]">Pengiriman &amp; pembayaran</a><a href="/workshop" className="hover:text-[#a33b32]">Workshop</a></div></div>
    </div>
    <div className="border-t border-[#e1e7e4] py-5 text-center text-xs text-[#65726c]">© 2026 Akoor Wood · Dari Kayu Menjadi Cerita</div>
   </div>
  </footer>
 </main>
}
