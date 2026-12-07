import SiteHeader from '../../components/site-header'

export const metadata = {"title":"Workshop Furniture Jepara – Proses Pengerjaan","description":"Kenali tahapan pengerjaan furniture Akoor Wood, dari pemilihan kayu hingga pengiriman.","alternates":{"canonical":"/workshop"},"openGraph":{"title":"Workshop Furniture Jepara – Proses Pengerjaan","description":"Kenali tahapan pengerjaan furniture Akoor Wood, dari pemilihan kayu hingga pengiriman.","url":"/workshop","images":["https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-hero-modern.webp"]},"twitter":{"card":"summary_large_image","title":"Workshop Furniture Jepara – Proses Pengerjaan","description":"Kenali tahapan pengerjaan furniture Akoor Wood, dari pemilihan kayu hingga pengiriman.","images":["https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-hero-modern.webp"]}}

const steps = [
  ['Pilih Kayu','kayu','M12 3 3 8v8l9 5 9-5V8l-9-5ZM3 8l9 5 9-5M12 13v8'],
  ['Pengerjaan','pengerjaan','m14 4 6 6-3 3-6-6M13 9 4 18l2 2 9-9M14 4l2-2 6 6-2 2'],
  ['Finishing','finishing','M13 3h7v6h-7zM16 9v4l4 3v5h-4v-5l-5-4V9M3 8l4 2M2 14h5M4 20l4-3'],
  ['Quality Check','quality','M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z M8 12l3 3 5-6'],
  ['Pengiriman','pengiriman','M2 4h13v14H2zM15 9h4l3 4v5h-7M5 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16 18a2 2 0 1 0 4 0 2 2 0 1 0-4 0'],
]

export default function WorkshopPage() {
 return <main className="min-h-screen bg-[#faf7f2] text-[#4b3025]">
  <SiteHeader />
  <section className="relative isolate mx-auto max-w-[1440px] overflow-hidden bg-[#f3e8d9]">
   <div className="relative z-10 px-5 py-7 sm:px-8 lg:w-[48%] lg:px-16 lg:py-10">
    <p className="text-sm"><a href="/">Beranda</a> / Workshop</p>
    <p className="mt-6 text-xs font-bold uppercase tracking-[.24em] text-[#914526]">Workshop Akoor Wood</p>
    <h1 className="mt-3 font-serif text-3xl font-bold leading-tight lg:text-4xl xl:text-5xl">Melihat Lebih Dekat Proses di Workshop Kami</h1>
    <p className="mt-4 text-sm leading-relaxed sm:text-base">Dari pemilihan kayu, pengerjaan oleh pengrajin berpengalaman, hingga finishing yang rapi—setiap tahap dilakukan dengan perhatian pada detail dan kualitas.</p>
    <a href="#alur" className="mt-5 inline-flex items-center gap-3 rounded-full border border-[#873128] px-5 py-3 text-sm font-semibold"><span aria-hidden="true">↓</span> Lihat Proses Kami</a>
   </div>
   <div className="relative aspect-[2/1] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[66%]">
    <img src="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-hero-modern.webp" alt="Ilustrasi pengrajin sedang menghaluskan kayu" className="h-full w-full object-cover object-right"/>
    <div className="absolute inset-0 bg-gradient-to-b from-[#f3e8d9] via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#f3e8d9] lg:via-transparent lg:to-transparent"/>
   </div>
  </section>
  <section id="alur" className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-10 sm:px-8 lg:px-12">
   <p className="text-center text-xs font-bold uppercase tracking-[.24em] text-[#914526]">Tahapan Pengerjaan</p>
   <h2 className="mt-3 text-center font-serif text-3xl font-bold md:text-4xl">Alur Kerja di Workshop</h2>
   <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
    {steps.map(([title,key,path],i)=><article key={key} className="relative rounded-xl border border-[#e5d6c5] bg-[#f5ecdf]">
     <div className="flex flex-col items-center px-2 pt-4 text-center">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-[#793e23]" aria-hidden="true"><path d={path}/></svg>
      <h3 className="mt-2 font-serif text-lg font-bold">{title}</h3>
     </div>
     <div className="relative mt-2 aspect-[2/1] overflow-hidden rounded-b-xl"><img src={key==='pengerjaan'?'https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-pengerjaan-table-saw.webp':key==='pengiriman'?'https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/workshop-pengiriman-truk.webp':'/workshop-'+key+'.webp'} alt={'Ilustrasi '+title.toLowerCase()} loading="lazy" className="h-full w-full object-cover"/><div className="absolute inset-0 bg-gradient-to-b from-[#f5ecdf] via-transparent to-transparent"/></div>
     {i<4&&<span aria-hidden="true" className="absolute -right-5 top-1/2 hidden text-2xl text-[#793e23] lg:block">›</span>}
    </article>)}
   </div>
   <p className="mt-5 text-center text-xs text-[#806e61]">Gambar merupakan ilustrasi tahapan pengerjaan furniture.</p>
  </section>
 </main>
}
