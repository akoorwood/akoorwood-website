import ResponsiveImage from '../../components/responsive-image'
import Link from 'next/link'
import SiteHeader from '../../components/site-header'
import SiteFooter from '../../components/site-footer'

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
 ['/workshop-kayu.webp','Pemilihan kayu','Menentukan material sesuai karakter dan kebutuhan furnitur.'],
 ['/v3-workshop-realistic.webp','Pengerjaan kayu','Membentuk, merakit, dan menghaluskan setiap bagian.'],
 ['/workshop-finishing.webp','Finishing','Memberi sentuhan akhir pada warna dan permukaan kayu.'],
]
export default function AboutPage() {
 return <div className="min-h-screen bg-white text-[#27332f]">
  <SiteHeader />
  <main>
   <section className="border-b border-[#e4e8e6] bg-[#f7f8f7]">
    <div className="mx-auto max-w-[1200px] px-5 pt-5 sm:px-8">
     <nav aria-label="Breadcrumb" className="text-sm text-[#596761]"><Link prefetch={false} href="/" className="hover:text-[#a33b32]">Beranda</Link> / <span aria-current="page">Tentang Kami</span></nav>
     <div className="mx-auto max-w-3xl py-12 text-center sm:py-20">
      <p className="text-xs font-semibold uppercase tracking-[.22em] text-[#a33b32]">Mengenal Akoor Wood</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight sm:text-5xl">Lebih dari Sekadar Furnitur.</h1>
      <div className="mx-auto mt-5 h-0.5 w-10 bg-[#a33b32]" />
      <p className="mt-5 text-base leading-relaxed text-[#596761] sm:text-lg">Tentang kayu, keterampilan, dan perhatian pada setiap detail.</p>
     </div>
    </div>
   </section>
   <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 md:gap-14 md:py-20">
    <figure><ResponsiveImage sizes="(min-width: 1280px) 560px, (min-width: 768px) 50vw, calc(100vw - 32px)" src="/v3-about-workshop.webp" alt="Ilustrasi suasana gudang produksi kursi dan pengrajin furnitur Jepara" width={1440} height={960} loading="lazy" className="block h-auto w-full rounded-xl object-contain" /><figcaption className="mt-2 text-xs text-[#596761]">Ilustrasi proses pengerjaan furnitur.</figcaption></figure>
    <div><p className="text-xs font-semibold uppercase tracking-[.2em] text-[#a33b32]">Siapa Kami</p><h2 className="mt-3 font-serif text-3xl">Dari Kayu Menjadi Cerita</h2><div className="mt-5 space-y-4 leading-relaxed text-[#596761]"><p>Berawal dari Jepara, Akoor Wood menghadirkan furnitur yang mempertemukan karakter alami kayu dengan keterampilan pengrajin dan kebutuhan ruang masa kini.</p><p>Dari kursi makan dan meja hingga sofa serta furnitur custom, kami memperhatikan material, konstruksi, kenyamanan, dan detail finishing.</p></div></div>
   </section>
   <section className="bg-[#f7f8f7]"><div className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 md:py-16"><h2 className="font-serif text-3xl">Filosofi Kami</h2><p className="mt-4 max-w-2xl leading-relaxed text-[#596761]">Furnitur bukan sekadar pengisi ruangan. Kami ingin setiap karya memiliki fungsi, karakter, dan nilai dalam kehidupan sehari-hari.</p><div className="mt-8 grid gap-6 md:grid-cols-3">{principles.map(([title,body])=><article key={title} className="border-t border-[#dce4df] pt-5"><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-[#596761]">{body}</p></article>)}</div></div></section>
   <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 md:py-16"><h2 className="font-serif text-3xl">Proses Pengerjaan</h2><p className="mt-4 max-w-3xl leading-relaxed text-[#596761]">Mulai dari pemilihan kayu, pengerjaan, finishing hingga pemeriksaan kualitas dan pengiriman, setiap tahapan memiliki peran dalam hasil akhir furnitur.</p><div className="mt-7 grid gap-5 sm:grid-cols-3">{gallery.map(([src,title,body])=><figure key={src} className="overflow-hidden rounded-xl border border-[#e4e8e6] bg-[#f7f8f7]"><ResponsiveImage sizes="(min-width: 1280px) 360px, (min-width: 768px) 33vw, calc(100vw - 32px)" src={src} alt={'Ilustrasi '+title.toLowerCase()} loading="lazy" className="aspect-[4/3] w-full object-cover"/><figcaption className="px-4 py-4"><h3 className="text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#596761]">{body}</p></figcaption></figure>)}</div><p className="mt-3 text-xs text-[#596761]">Gambar merupakan ilustrasi tahapan pengerjaan furnitur.</p><Link prefetch={false} href="/workshop" className="mt-6 inline-block border-b border-[#a33b32] pb-1 text-sm font-semibold text-[#a33b32]">Kenali workshop kami →</Link></section>
   <section className="border-y border-[#e4e8e6] bg-[#f7f8f7]"><div className="mx-auto grid max-w-[1200px] gap-8 px-5 py-12 sm:px-8 md:grid-cols-2 md:py-16"><div><h2 className="font-serif text-3xl">Custom Furniture</h2><p className="mt-4 leading-relaxed text-[#596761]">Ukuran, warna finishing, dan pilihan kain jok dapat didiskusikan sesuai konsep ruang Anda.</p><Link prefetch={false} href="/custom" className="mt-5 inline-block border-b border-[#a33b32] pb-1 text-sm font-semibold text-[#a33b32]">Jelajahi Custom Studio →</Link></div><div><h2 className="font-serif text-3xl">Komitmen Kami</h2><p className="mt-4 leading-relaxed text-[#596761]">Kami mengutamakan perhatian pada kualitas pengerjaan, komunikasi kebutuhan pelanggan, dan kesesuaian furnitur dengan ruang yang direncanakan.</p><Link prefetch={false} href="/katalog" className="mt-5 inline-block border-b border-[#a33b32] pb-1 text-sm font-semibold text-[#a33b32]">Lihat katalog produk →</Link></div></div></section>
  </main>
      <SiteFooter whatsapp={whatsapp}/>

 </div>
}
