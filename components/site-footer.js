import ResponsiveImage from './responsive-image'
import WhatsAppIcon from './whatsapp-icon'

const wa='https://wa.me/6281226162778?text='+encodeURIComponent('Halo Admin Akoor Wood, saya ingin berkonsultasi mengenai kebutuhan furniture.')
const navigation=[['Katalog','/katalog'],['Koleksi','/koleksi'],['Custom Furniture','/custom'],['Artikel & Panduan','/artikel']]
const services=[['Keranjang penawaran','/keranjang'],['Produk favorit','/katalog?favorit=1#catalog-results'],['Workshop','/workshop']]

export default function SiteFooter({whatsapp=wa}) {
 return <footer id="contact" className="akoor-footer scroll-mt-36 border-t border-[#e4e8e6] bg-white text-[#27332f]">
  <div className="border-b border-[#e1e7e4] bg-[#e3edf2]">
   <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-5 px-4 py-7 sm:px-6 sm:py-9 md:flex-row md:items-center lg:px-8">
    <div><h2 className="text-xl font-semibold tracking-tight sm:text-3xl">Ada Rencana untuk Ruang Anda?</h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-[#50605d] sm:text-base">Diskusikan pilihan furnitur, kebutuhan custom, harga, dan pengiriman bersama kami.</p></div>
    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#a33b32] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#873027]"><WhatsAppIcon/> Konsultasi WhatsApp</a>
   </div>
  </div>
  <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
   <div className="grid grid-cols-2 gap-x-5 gap-y-7 py-8 sm:gap-8 sm:py-10 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
    <div className="col-span-2 lg:col-span-1"><a href="/" aria-label="Akoor Wood, beranda" className="inline-flex items-center gap-2.5"><ResponsiveImage sizes="40px" src="/akoor-logo-transparant.png" alt="" width={40} height={40} className="h-10 w-10 object-contain"/><span className="text-lg font-bold tracking-[.08em] text-[#a33b32]">AKOOR WOOD</span></a><p className="mt-4 max-w-xs text-sm leading-relaxed text-[#57645f]">Furnitur kayu jati dari Jepara untuk rumah, kafe, restoran, dan berbagai kebutuhan proyek.</p>
     <a href="/tentang-kami" className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#e4e8e6] bg-[#f4f6f5] px-4 py-2.5 text-sm font-semibold text-[#394743] transition hover:!border-[#a33b32] hover:!bg-[#a33b32] hover:!text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32]">
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[17px] w-[17px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/></svg>
      Tentang Kami
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
     </a></div>
    <div><h3 className="font-semibold">Jelajahi Akoor</h3><div className="mt-3 grid gap-2.5 text-sm text-[#56645f]">{navigation.map(([label,href])=><a key={href} href={href} className="hover:text-[#a33b32]">{label}</a>)}</div></div>
    <div><h3 className="font-semibold">Layanan Pembeli</h3><div className="mt-3 grid gap-2.5 text-sm text-[#56645f]">{services.map(([label,href])=><a key={href} href={href} className="hover:text-[#a33b32]">{label}</a>)}<a href={whatsapp} target="_blank" rel="noopener noreferrer" className="hover:text-[#a33b32]">Pengiriman &amp; pembayaran</a></div></div>
    <div className="col-span-2 lg:col-span-1"><h3 className="font-semibold">Hubungi Kami</h3><div className="mt-3 grid gap-2.5 text-sm leading-relaxed text-[#56645f]"><a href="/workshop#lokasi" className="hover:text-[#a33b32]">Batealit, Jepara, Jawa Tengah</a><span>Senin–Sabtu, 08.00–16.00 WIB</span><a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-[#a33b32]"><WhatsAppIcon className="h-4 w-4 shrink-0"/> WhatsApp kami</a></div></div>
   </div>
   <div className="flex flex-col gap-1 border-t border-[#e1e7e4] py-4 text-xs text-[#65726c] sm:flex-row sm:justify-between"><span>© 2026 Akoor Wood</span><span>Dari Kayu Menjadi Cerita</span></div>
  </div>
 </footer>
}
