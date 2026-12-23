import ResponsiveImage from '../../components/responsive-image'
import Link from 'next/link'
import SiteHeader from '../../components/site-header'
import WhatsAppIcon from '../../components/whatsapp-icon'
export const metadata = {"title":{"absolute":"Jasa Pembuatan Mebel Custom Minimalis - Furniture Jepara"},"description":"Akoor Wood melayani pembuatan mebel custom untuk rumah, kafe, restoran, dan hotel sesuai desain, ukuran, material, kain jok, dan finishing pilihan Anda.","alternates":{"canonical":"/custom"},"openGraph":{"title":"Jasa Pembuatan Mebel Custom Minimalis - Furniture Jepara","description":"Akoor Wood melayani pembuatan mebel custom untuk rumah, kafe, restoran, dan hotel sesuai desain, ukuran, material, kain jok, dan finishing pilihan Anda.","url":"/custom","images":["https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/custom-studio-hero.webp"]},"twitter":{"card":"summary_large_image","title":"Jasa Pembuatan Mebel Custom Minimalis - Furniture Jepara","description":"Akoor Wood melayani pembuatan mebel custom untuk rumah, kafe, restoran, dan hotel sesuai desain, ukuran, material, kain jok, dan finishing pilihan Anda.","images":["https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/custom-studio-hero.webp"]}}

const wa='https://wa.me/6281226162778?text='+encodeURIComponent('Halo Akoor Wood, saya ingin berkonsultasi mengenai pilihan kain jok dan finishing kayu.')
function Icon({type}) {
 const paths={grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',palette:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4c-1-1 0-3 2-3h2a3 3 0 0 0 3-3c0-5-4-8-9-8zM7 9h.1M11 6h.1M16 8h.1M6 14h.1',drop:'M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z',sliders:'M3 5h18M3 12h18M3 19h18M8 2v6M16 9v6M10 16v6',leaf:'M20 3C8 3 3 9 5 17c8 2 14-3 15-14zM3 21L15 9',mountain:'m2 20 8-13 5 8 3-5 6 10z',ruler:'M3 16L16 3l5 5L8 21zM7 12l3 3m1-7 3 3m1-7 3 3',chair:'M5 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M5 11a2 2 0 0 0-3 2v5h20v-5a2 2 0 0 0-3-2v4H5zM5 18v3m14-3v3',wood:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',spark:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',shield:'M12 2l9 4v6c0 5-5 8-9 10-4-2-9-5-9-10V6zM8 12l3 3 5-6',book:'M12 5v16M12 5C8 2 4 3 2 4v15c4-2 7-1 10 2 3-3 6-4 10-2V4c-2-1-6-2-10 1',check:'m5 12 4 4L19 6',chat:'M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4zM8 11h8',swatch:'M4 3h6v17a3 3 0 0 1-6 0zM10 6l5-3 4 6-9 8M12 17l9-4 2 6-13 3'}
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7 shrink-0"><path d={paths[type]}/></svg>
}
const images='/v3-custom-hd/'
const customWa='https://wa.me/6281226162778?text='+encodeURIComponent('Halo Akoor Wood, saya ingin konsultasi custom furniture sesuai gambar referensi dan ukuran khusus.')
const primary='inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#a63d32] px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#98352c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32]'
const secondary='inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#a33b32] px-5 py-3 text-center text-sm font-semibold text-[#a33b32] transition hover:bg-[#eef3ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32]'
const heading='text-2xl font-semibold leading-tight tracking-tight text-[#27332f] sm:text-3xl'

const options=[
 ['kain','Pilihan Kain Jok','chair'],
 ['finishing','Pilihan Finishing Kayu','wood'],
 ['panduan','Panduan Kombinasi','spark'],
 ['custom-furniture','Custom Furniture','ruler']
]
const steps=[
 ['chat','Konsultasi & Ide','Sampaikan kebutuhan, ukuran, dan gaya yang Anda inginkan.'],
 ['swatch','Pilih Material','Tentukan kain, finishing kayu, dan kombinasinya.'],
 ['shield','Produksi','Kami kerjakan dengan standar kualitas Akoor Wood.'],
 ['check','Pengiriman','Furnitur siap diantar ke lokasi Anda.']
]
const materials=[
 ['kain','Pilih Kain Jok Sesuai Gaya Anda','Pertimbangkan tekstur, warna, dan kebutuhan penggunaan furnitur Anda.','Katalog merek, koleksi dan kode kain sedang disiapkan.','Tanyakan pilihan kain'],
 ['finishing','Pilih Warna Finishing Kayu','Dari nuansa natural hingga warna lebih gelap, sesuaikan karakter kayu dengan ruangan Anda.','Koleksi sampel finishing aktual sedang disiapkan.','Tanyakan pilihan finishing']
]
export default function CustomStudio(){
 return <><SiteHeader/><main className="bg-[#fdfdfc] text-[#27332f]">
  <div className="mx-auto max-w-[1344px] px-4 pb-12 pt-5 sm:px-6 sm:pb-16 sm:pt-7 lg:px-8">
   <section className="relative isolate overflow-hidden rounded-2xl bg-[#f2f5f3] xl:flex xl:aspect-[2060/763] xl:items-stretch">
    <ResponsiveImage sizes="(min-width: 640px) 140vw, 170vw" src={images+'custom-studio-hero.webp'} alt="Ilustrasi sampel kain jok dan material furnitur" width={2060} height={763} fetchPriority="high" className="block aspect-[16/10] w-full object-cover object-right sm:aspect-[2/1] xl:hidden" />
    <div aria-hidden="true" className="custom-hero-visual absolute inset-0 -z-10 hidden bg-cover bg-center xl:block" style={{backgroundImage:"linear-gradient(90deg,var(--custom-hero-bg,#e9dfd2) 0%,rgba(var(--custom-hero-rgb,233,223,210),.92) 31%,transparent 44%),url('"+images+"custom-studio-hero.webp')"}}/>
    <div className="relative flex flex-col justify-center px-5 py-7 sm:px-8 xl:w-[43%] xl:px-9 xl:py-6 2xl:px-12">
     <p className="text-xs font-semibold tracking-[.14em] text-[#a33b32]">CUSTOM STUDIO AKOOR WOOD</p>
     <h1 className="mt-3 text-[clamp(1.85rem,3.6vw,3.15rem)] font-semibold leading-[1.12] tracking-[-.035em]">Rancang Furnitur Sesuai Selera Anda</h1>
     <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#394743] sm:text-base">Bebas memilih kain jok, warna finishing kayu, dan kombinasinya. Wujudkan furnitur yang serasi dengan gaya dan kebutuhan ruang Anda.</p>
     <div className="mt-6 flex flex-wrap gap-3"><a href={wa} target="_blank" rel="noreferrer" className={primary}><WhatsAppIcon/>Konsultasi Custom</a><a href="#pilihan" className={secondary+' bg-[#fdfdfc]/80'}>Jelajahi Pilihan</a></div>
    </div>
   </section>
   <nav id="pilihan" aria-label="Pilihan custom" className="mt-6 grid scroll-mt-36 grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
    {options.map(([id,label,type])=><a key={id} href={'#'+id} className="flex min-h-12 min-w-0 items-center gap-2 rounded-full border border-[#e4e8e6] bg-[#f4f6f5] px-3 py-3 text-xs font-semibold text-[#394743] transition hover:border-[#a33b32] hover:text-[#a33b32] sm:gap-3 sm:px-5 sm:text-sm"><span className="shrink-0 text-[#526b49] [&>svg]:h-5 [&>svg]:w-5"><Icon type={type}/></span><span className="min-w-0 flex-1 leading-snug">{label}</span><span aria-hidden="true" className="hidden text-[#a33b32] sm:inline">→</span></a>)}
   </nav>
   <section aria-labelledby="alur-custom" className="mt-10 border-y border-[#e4e8e6] py-9 sm:mt-12 sm:py-12">
    <p className="text-xs font-semibold tracking-[.14em] text-[#a33b32]">ALUR CUSTOM FURNITURE</p>
    <h2 id="alur-custom" className={'mt-2 '+heading}>Mudah, Jelas, dan Fleksibel</h2>
    <p className="mt-2 text-sm leading-relaxed text-[#596761] sm:text-base">Dari ide hingga menjadi furnitur di ruang Anda.</p>
    <ol className="mt-7 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-8 lg:grid-cols-4">
     {steps.map(([type,title,desc])=><li key={title} className="min-w-0"><span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ef] text-[#526b49] [&>svg]:h-6 [&>svg]:w-6"><Icon type={type}/></span><h3 className="mt-3 text-sm font-semibold sm:text-base">{title}</h3><p className="mt-2 text-sm leading-relaxed text-[#596761]">{desc}</p></li>)}
    </ol>
   </section>
   <section aria-labelledby="eksplorasi-custom" className="py-10 sm:py-14">
    <div className="max-w-2xl">
     <p className="text-xs font-semibold tracking-[.14em] text-[#a33b32]">EKSPLORASI CUSTOM STUDIO</p>
     <h2 id="eksplorasi-custom" className={'mt-2 '+heading}>Detail Kecil, Karakter Besar.</h2>
     <p className="mt-3 text-sm leading-relaxed text-[#596761] sm:text-base">Eksplorasi pilihan kain, finishing kayu, dan desain untuk furnitur yang mencerminkan karakter Anda.</p>
    </div>
    <div className="mt-6 grid gap-5 md:grid-cols-2 lg:gap-7">
     {materials.map(([id,title,desc,note,cta])=><section key={id} id={id} className="flex min-w-0 scroll-mt-36 flex-col overflow-hidden rounded-2xl border border-[#e4e8e6] bg-white">
      <ResponsiveImage sizes="(min-width: 1344px) 640px, (min-width: 768px) 50vw, calc(100vw - 32px)" src={images+'custom-detail-'+id+'.webp'} alt={'Ilustrasi '+title} loading="lazy" width={1536} height={1024} className="block aspect-[3/2] w-full object-cover"/>
      <div className="flex flex-1 flex-col p-5 sm:p-7">
       <h2 className="text-xl font-semibold leading-snug tracking-tight sm:text-2xl">{title}</h2>
       <p className="mt-3 text-sm leading-relaxed text-[#596761] sm:text-base">{desc}</p>
       <p className="mt-4 text-xs leading-relaxed text-[#65726c] sm:text-sm">{note}</p>
       <div className="mt-auto pt-5"><a href={wa} target="_blank" rel="noreferrer" className={secondary}>{cta}<span aria-hidden="true">→</span></a></div>
      </div>
     </section>)}
    </div>
   </section>
   <section id="panduan" aria-labelledby="kombinasi-heading" className="scroll-mt-36 border-t border-[#e4e8e6] py-10 sm:py-14">
    <h2 id="kombinasi-heading" className={heading}>Inspirasi Kombinasi</h2>
    <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#596761] sm:text-base">Temukan ide perpaduan kain, finishing kayu, dan gaya ruangan yang serasi.</p>
    <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-7">
     { [['01','Krem natural'],['02','Olive'],['03','Aksen terakota']].map(([n,label])=><figure key={n} className="min-w-0"><ResponsiveImage sizes="(min-width: 1344px) 410px, (min-width: 640px) 33vw, calc(100vw - 32px)" src={images+'custom-detail-kombinasi-'+n+'.webp'} alt={'Ilustrasi kombinasi '+label} loading="lazy" width={1254} height={1254} className="block aspect-square w-full rounded-xl object-contain"/><figcaption className="mt-3 text-sm font-semibold sm:text-base">{label}</figcaption></figure>)}
    </div>
    <p className="mt-5 text-xs leading-relaxed text-[#65726c] sm:text-sm">Ilustrasi inspirasi, bukan jaminan ketersediaan material. Sesuaikan dengan pencahayaan dan warna ruangan.</p>
   </section>
   <section id="custom-furniture" aria-labelledby="custom-heading" className="scroll-mt-36 overflow-hidden rounded-2xl border border-[#e4e8e6] bg-[#eef3ef] md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
    <ResponsiveImage sizes="(min-width: 1344px) 640px, (min-width: 768px) 50vw, calc(100vw - 32px)" src="/v3-room-custom.webp" alt="Ilustrasi pelanggan mencoba kursi dan memilih kain jok serta finishing kayu" width={1200} height={1200} loading="lazy" className="block aspect-square h-auto w-full self-center object-contain"/>
    <div className="min-w-0 p-5 sm:p-8 lg:p-10">
     <h2 id="custom-heading" className={heading}>Custom Furniture</h2>
     <p className="mt-3 text-sm leading-relaxed text-[#596761] sm:text-base">Rancang furnitur sesuai kebutuhan, gaya, dan ruang Anda.</p>
     <h3 className="mt-6 text-lg font-semibold">Panduan Custom</h3>
     <ul className="mt-4 space-y-3 text-sm leading-relaxed sm:text-base">
      {['Kirim referensi gambar dan tentukan ukuran yang Anda butuhkan.','Diskusikan model, kain jok, dan finishing kayu.','Konfirmasikan sampel, harga, kelayakan desain, dan waktu pengerjaan bersama admin.'].map(label=><li key={label} className="flex items-start gap-3"><span className="mt-0.5 shrink-0 text-[#526b49] [&>svg]:h-5 [&>svg]:w-5"><Icon type="check"/></span><span>{label}</span></li>)}
     </ul>
     <div className="mt-6 flex flex-wrap items-center gap-3"><a href={customWa} target="_blank" rel="noreferrer" className={primary}><WhatsAppIcon/>Konsultasi Custom Sekarang</a><Link prefetch={false} href="/katalog" className={secondary}>Lihat katalog produk →</Link></div>
     <p className="mt-5 text-xs leading-relaxed text-[#65726c]"><strong>Catatan:</strong> Warna pada layar dapat berbeda dari sampel fisik. Konfirmasikan pilihan dan ketersediaan material sebelum memesan. Gambar merupakan ilustrasi.</p>
    </div>
   </section>
  </div>
 </main></>
}
