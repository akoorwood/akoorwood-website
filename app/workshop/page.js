import SiteHeader from '../../components/site-header'
const whatsapp = 'https://wa.me/6281226162778?text=Halo%20Admin%20Akoor%20Wood%20%F0%9F%91%8B%0A%0ASaya%20berkunjung%20dari%20website%20Akoor%20Wood.%20Saya%20ingin%20bertanya%20mengenai%20produk%20furniture%20yang%20tersedia.%0A%0AMohon%20informasinya.%20Terima%20kasih.'
export const metadata = {"title":"Workshop Furniture Jepara – Proses Pengerjaan","description":"Kenali proses pengerjaan furniture Akoor Wood serta alamat dan jam kunjungan workshop di Batealit, Jepara.","alternates":{"canonical":"/workshop"},"openGraph":{"title":"Workshop Furniture Jepara – Proses Pengerjaan","description":"Kenali proses pengerjaan furniture Akoor Wood serta alamat dan jam kunjungan workshop di Batealit, Jepara.","url":"/workshop","images":["https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-hero-modern.webp"]},"twitter":{"card":"summary_large_image","title":"Workshop Furniture Jepara – Proses Pengerjaan","description":"Kenali proses pengerjaan furniture Akoor Wood serta alamat dan jam kunjungan workshop di Batealit, Jepara.","images":["https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-hero-modern.webp"]}}


const steps = [
  ['Pilih Kayu','kayu','M12 3 3 8v8l9 5 9-5V8l-9-5ZM3 8l9 5 9-5M12 13v8'],
  ['Pengerjaan','pengerjaan','m14 4 6 6-3 3-6-6M13 9 4 18l2 2 9-9M14 4l2-2 6 6-2 2'],
  ['Finishing','finishing','M13 3h7v6h-7zM16 9v4l4 3v5h-4v-5l-5-4V9M3 8l4 2M2 14h5M4 20l4-3'],
  ['Quality Check','quality','M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M8 12l3 3 5-6'],
  ['Pengiriman','pengiriman','M2 4h13v14H2zM15 9h4l3 4v5h-7M5 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0'],
]


const maps = 'https://share.google/Ix0e0Foi1O91NKsIb'
const imageFor = key => key === 'pengerjaan' ? 'https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-pengerjaan-table-saw.webp' : key === 'pengiriman' ? 'https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-pengiriman-truk.webp' : '/workshop-'+key+'.webp'
export default function WorkshopPage() {
 return <div className="min-h-screen bg-white text-[#292521]">
  <SiteHeader />
  <main>
   <section className="border-b border-[#eee8e2] bg-[#faf9f7]">
    <div className="mx-auto max-w-6xl px-5 pt-5 sm:px-8">
     <nav aria-label="Breadcrumb" className="text-sm text-[#66564b]"><a href="/" className="hover:text-[#a33b32]">Beranda</a> / <span aria-current="page">Workshop</span></nav>
     <div className="mx-auto max-w-3xl py-12 text-center sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#a33b32]">Workshop Akoor Wood</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-5xl">Di Balik Setiap Karya.</h1>
      <div className="mx-auto mt-5 h-0.5 w-10 bg-[#a33b32]" />
      <p className="mt-5 text-base leading-relaxed text-[#66564b] sm:text-lg">Mengenal proses, keterampilan, dan perjalanan kayu menjadi furnitur.</p>
     </div>
    </div>
   </section>
   <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 md:gap-14 md:py-20">
    <figure><img src="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-hero-modern.webp" alt="Ilustrasi pengrajin menghaluskan kayu" className="w-full rounded-xl"/><figcaption className="mt-2 text-xs text-[#66564b]">Ilustrasi proses pengerjaan furnitur.</figcaption></figure>
    <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#a33b32]">Dari Workshop Kami</p><h2 className="mt-3 font-serif text-3xl">Dari Material Menjadi Karya</h2><p className="mt-5 leading-relaxed text-[#66564b]">Dari pemilihan kayu, pengerjaan oleh pengrajin, hingga finishing, setiap tahap dilakukan dengan perhatian pada detail dan kualitas.</p><a href="#alur" className="mt-6 inline-block border-b border-[#a33b32] pb-1 text-sm font-semibold text-[#a33b32]">Lihat proses kami ↓</a></div>
   </section>
   <section id="alur" className="scroll-mt-24 bg-[#faf9f7]"><div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16">
    <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#a33b32]">Tahapan Pengerjaan</p><h2 className="mt-3 font-serif text-3xl">Alur Kerja di Workshop</h2>
    <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">{steps.map(([title,key,path],i)=><article key={key} className="border-t border-[#d9c8bc] pt-4"><div className="flex items-center gap-2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 shrink-0 text-[#a33b32]" aria-hidden="true"><path d={path}/></svg><span className="text-xs text-[#66564b]">0{i+1}</span></div><h3 className="mt-3 font-serif text-lg">{title}</h3><img src={imageFor(key)} alt={'Ilustrasi '+title.toLowerCase()} loading="lazy" className="mt-3 aspect-[4/3] w-full rounded-lg object-cover"/></article>)}</div>
    <p className="mt-5 text-xs text-[#66564b]">Gambar merupakan ilustrasi tahapan pengerjaan, bukan dokumentasi workshop.</p>
   </div></section>
   <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16"><h2 className="font-serif text-3xl">Galeri Proses</h2><div className="mt-6 grid gap-5 sm:grid-cols-3">{steps.filter((_,i)=>[0,1,2].includes(i)).map(([title,key])=><figure key={key}><img src={imageFor(key)} alt={'Ilustrasi '+title.toLowerCase()} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover"/><figcaption className="mt-2 text-sm text-[#66564b]">{title} — ilustrasi</figcaption></figure>)}</div></section>
   <section id="lokasi" className="border-y border-[#eee8e2] bg-[#faf9f7]"><div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16"><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#a33b32]">Kunjungi Kami</p><h2 className="mt-3 font-serif text-3xl">Workshop Akoor Wood</h2><div className="mt-8 grid gap-8 md:grid-cols-2">
    <div className="space-y-6"><div><h3 className="font-semibold">Alamat Workshop</h3><address className="mt-2 not-italic leading-relaxed text-[#66564b]">Desa Pekalongan, RT 03/RW 01, Kecamatan Batealit, Kabupaten Jepara, Jawa Tengah 59461, Indonesia.</address></div><div><h3 className="font-semibold">Jam Operasional</h3><p className="mt-2 text-[#66564b]">Senin–Sabtu: 08.00–16.00 WIB<br/>Minggu: Tutup</p></div><div><h3 className="font-semibold">Kunjungan Workshop</h3><p className="mt-2 text-[#66564b]">Silakan menghubungi kami melalui WhatsApp sebelum berkunjung.</p><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full bg-[#a33b32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#873128]">Hubungi WhatsApp</a></div></div>
    <div className="flex flex-col items-center justify-center rounded-xl border border-[#e5d8cf] bg-white p-8 text-center"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-12 w-12 text-[#a33b32]" aria-hidden="true"><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg><h3 className="mt-4 font-serif text-2xl">Lokasi Workshop</h3><p className="mt-3 text-sm text-[#66564b]">Buka Google Maps untuk melihat lokasi dan petunjuk arah. Lokasi saat ini tercatat sebagai Tribun Furniture.</p><a href={maps} target="_blank" rel="noopener noreferrer" className="mt-5 rounded-full border border-[#a33b32] px-5 py-3 text-sm font-semibold text-[#a33b32] hover:bg-[#a33b32] hover:text-white">Petunjuk Arah ↗</a></div>
   </div></div></section>
  </main>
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
 </div>
}
