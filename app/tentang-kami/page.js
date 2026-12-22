import SiteHeader from '../../components/site-header'

const whatsapp = 'https://wa.me/6281226162778?text=Halo%20Admin%20Akoor%20Wood%20%F0%9F%91%8B%0A%0ASaya%20berkunjung%20dari%20website%20Akoor%20Wood.%20Saya%20ingin%20bertanya%20mengenai%20produk%20furniture%20yang%20tersedia.%0A%0AMohon%20informasinya.%20Terima%20kasih.'
const description = 'Akoor Wood adalah produsen furniture Jepara yang mengutamakan karakter alami kayu, keindahan desain, kenyamanan, dan kualitas pengerjaan.'
export const metadata = {
 title: { absolute: 'Mengenal Akoor Wood - Produsen Furniture Jepara' },
 description,
 alternates: { canonical: '/tentang-kami' },
 openGraph: { title: 'Mengenal Akoor Wood - Produsen Furniture Jepara', description, url: '/tentang-kami' },
 twitter: { title: 'Mengenal Akoor Wood - Produsen Furniture Jepara', description },
}
const principles = [
 ['Material','Menghargai karakter alami kayu dalam pemilihan material.'],
 ['Fungsi & kenyamanan','Memperhatikan kebutuhan ruang dan penggunaan sehari-hari.'],
 ['Detail pengerjaan','Memberi perhatian pada konstruksi dan hasil finishing.'],
]
const gallery = [
 ['https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-hero-modern.webp','Pengerjaan kayu'],
 ['/workshop-kayu.webp','Pemilihan kayu'],
 ['/workshop-finishing.webp','Finishing'],
]
export default function AboutPage() {
 return <div className="min-h-screen bg-white text-[#27332f]">
  <SiteHeader />
  <main>
   <section className="border-b border-[#e4e8e6] bg-[#f7f8f7]">
    <div className="mx-auto max-w-6xl px-5 pt-5 sm:px-8">
     <nav aria-label="Breadcrumb" className="text-sm text-[#596761]"><a href="/" className="hover:text-[#a33b32]">Beranda</a> / <span aria-current="page">Tentang Kami</span></nav>
     <div className="mx-auto max-w-3xl py-12 text-center sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#a33b32]">Mengenal Akoor Wood</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-5xl">Lebih dari Sekadar Furnitur.</h1>
      <div className="mx-auto mt-5 h-0.5 w-10 bg-[#a33b32]" />
      <p className="mt-5 text-base leading-relaxed text-[#596761] sm:text-lg">Tentang kayu, keterampilan, dan perhatian pada setiap detail.</p>
     </div>
    </div>
   </section>
   <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 md:gap-14 md:py-20">
    <figure><img src="/v3-about-workshop.webp" alt="Ilustrasi suasana gudang produksi kursi dan pengrajin furnitur Jepara" width={1440} height={960} loading="lazy" className="block h-auto w-full rounded-xl object-contain" /><figcaption className="mt-2 text-xs text-[#596761]">Ilustrasi proses pengerjaan furnitur.</figcaption></figure>
    <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#a33b32]">Siapa Kami</p><h2 className="mt-3 font-serif text-3xl">Dari Kayu Menjadi Cerita</h2><div className="mt-5 space-y-4 leading-relaxed text-[#596761]"><p>Berawal dari Jepara, Akoor Wood menghadirkan furnitur yang mempertemukan karakter alami kayu dengan keterampilan pengrajin dan kebutuhan ruang masa kini.</p><p>Dari kursi makan dan meja hingga sofa serta furnitur custom, kami memperhatikan material, konstruksi, kenyamanan, dan detail finishing.</p></div></div>
   </section>
   <section className="bg-[#f7f8f7]"><div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16"><h2 className="font-serif text-3xl">Filosofi Kami</h2><p className="mt-4 max-w-2xl leading-relaxed text-[#596761]">Furnitur bukan sekadar pengisi ruangan. Kami ingin setiap karya memiliki fungsi, karakter, dan nilai dalam kehidupan sehari-hari.</p><div className="mt-8 grid gap-6 md:grid-cols-3">{principles.map(([title,body])=><article key={title} className="border-t border-[#dce4df] pt-5"><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-[#596761]">{body}</p></article>)}</div></div></section>
   <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16"><h2 className="font-serif text-3xl">Proses Pengerjaan</h2><p className="mt-4 max-w-3xl leading-relaxed text-[#596761]">Mulai dari pemilihan kayu, pengerjaan, finishing hingga pemeriksaan kualitas dan pengiriman, setiap tahapan memiliki peran dalam hasil akhir furnitur.</p><div className="mt-7 grid gap-5 sm:grid-cols-3">{gallery.map(([src,title])=><figure key={src}><img src={src} alt={'Ilustrasi '+title.toLowerCase()} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover"/><figcaption className="mt-2 text-sm text-[#596761]">{title} — ilustrasi</figcaption></figure>)}</div><a href="/workshop" className="mt-6 inline-block border-b border-[#a33b32] pb-1 text-sm font-semibold text-[#a33b32]">Kenali workshop kami →</a></section>
   <section className="border-y border-[#e4e8e6] bg-[#f7f8f7]"><div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 md:py-16"><div><h2 className="font-serif text-3xl">Custom Furniture</h2><p className="mt-4 leading-relaxed text-[#596761]">Ukuran, warna finishing, dan pilihan kain jok dapat didiskusikan sesuai konsep ruang Anda.</p><a href="/custom" className="mt-5 inline-block border-b border-[#a33b32] pb-1 text-sm font-semibold text-[#a33b32]">Jelajahi Custom Studio →</a></div><div><h2 className="font-serif text-3xl">Komitmen Kami</h2><p className="mt-4 leading-relaxed text-[#596761]">Kami mengutamakan perhatian pada kualitas pengerjaan, komunikasi kebutuhan pelanggan, dan kesesuaian furnitur dengan ruang yang direncanakan.</p><a href="/katalog" className="mt-5 inline-block border-b border-[#a33b32] pb-1 text-sm font-semibold text-[#a33b32]">Lihat katalog produk →</a></div></div></section>
  </main>
      <footer id="contact" className="mx-auto max-w-[1440px] scroll-mt-24 overflow-hidden bg-[#eaf1f3] text-[#27332f]">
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
              <p className="text-xs max-sm:text-[max(0.75rem,3.4783vw)] font-semibold uppercase tracking-[0.25em] text-[#a33b32]">Hubungi Kami</p>
              <h2 className="mt-2 sm:mt-4 text-[clamp(1rem,3.5vw,1.35rem)] max-sm:text-[max(1rem,4.6377vw)] font-semibold leading-tight tracking-tight sm:text-2xl lg:text-[42px] lg:leading-[1.2]">Ada Rencana untuk Ruang Anda?</h2>
              <p className="mt-3 sm:mt-5 text-xs max-sm:text-[max(0.75rem,3.4783vw)] sm:text-base leading-relaxed text-[#596761]">Punya ide, kebutuhan, atau proyek furniture yang sedang Anda persiapkan? Kami ingin mendengarnya.</p>
              <div className="mt-3 sm:mt-8 border-l-2 border-[#bd101b] pl-4 max-sm:pl-[max(1rem,4.6377vw)]">
                <h3 className="text-sm max-sm:text-[max(0.875rem,4.058vw)] sm:text-xl font-semibold tracking-[0.12em]">AKOOR WOOD</h3>
                <p className="mt-2 text-xs max-sm:text-[max(0.75rem,3.4783vw)] sm:text-sm text-[#596761]">Dari Kayu Menjadi Cerita</p>
              </div>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 sm:mt-8 inline-flex w-auto max-w-full items-center justify-center sm:w-auto rounded-full bg-[#bd101b] px-3 py-3 max-sm:px-[max(0.75rem,3.4783vw)] text-center text-xs max-sm:text-[max(0.75rem,3.4783vw)] sm:text-sm sm:py-3.5 sm:px-7 font-semibold text-white shadow-lg transition hover:bg-[#a30c16]"><span className="sm:hidden">Hubungi WhatsApp</span><span className="hidden sm:inline">Hubungi Kami via WhatsApp</span> <span className="ml-2" aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <div className="bg-[#eaf1f3] px-4 py-4 text-center text-xs text-[#596761]">
          <div className="mx-auto max-w-6xl">© 2026 Akoor Wood — Dari Kayu Menjadi Cerita</div>
        </div>
      </footer>

 </div>
}
