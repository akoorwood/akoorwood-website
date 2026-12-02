import SiteHeader from '../../components/site-header'
import { products } from '../../lib/products'
import { categories, categoryUrl } from '../../lib/catalog-seo'
import Catalog from './catalog'
const base='https://www.akoorwood.com'
export function seoMetadata(seo,path,page=1) {
 const title=seo.title+(page>1?' - Halaman '+page:'')
 const url=path+(page>1?'?page='+page:'')
 return {title,description:seo.description,alternates:{canonical:url},openGraph:{type:'website',locale:'id_ID',siteName:'Akoor Wood',title,description:seo.description,url},twitter:{card:'summary',title,description:seo.description}}
}
export function resolvePage(value,category='') {
 const n=Number(value||1)
 const max=Math.max(1,Math.ceil(products.filter(p=>!category||p.category===category).length/10))
 return Number.isSafeInteger(n)&&n>=1&&n<=max?n:1
}
export default function CatalogLayout({seo,category='',page=1}) {
 const path=categoryUrl(category)
 const items=products.filter(p=>!category||p.category===category).slice((page-1)*10,page*10)
 const schema={'@context':'https://schema.org','@type':'CollectionPage',name:seo.heading,url:base+path+(page>1?'?page='+page:''),description:seo.description,mainEntity:{'@type':'ItemList',itemListElement:items.map((p,i)=>({'@type':'ListItem',position:(page-1)*10+i+1,url:base+'/produk/'+p.slug,name:p.name}))}}
 return <main className="min-h-screen bg-[#f8f5f0] text-[#39291f]">
  <SiteHeader/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  <section className="relative isolate overflow-hidden bg-[#f4eadc] md:mx-auto md:max-w-[1440px] lg:flex lg:items-center lg:min-h-[340px]">
   <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-full bg-right bg-no-repeat lg:block" style={{backgroundImage:"url('/catalog-hero.webp')",backgroundSize:"auto 100%",maskImage:"linear-gradient(to right,transparent 0%,transparent 30%,black 65%)",WebkitMaskImage:"linear-gradient(to right,transparent 0%,transparent 30%,black 65%)"}}/>
   <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-[#f4eadc]/30 via-transparent to-transparent lg:block"/>
   <div aria-hidden="true" className="absolute inset-y-0 right-0 hidden w-[78%] min-[560px]:block lg:hidden" style={{backgroundImage:"url('/catalog-hero.webp')",backgroundSize:"auto 100%",backgroundRepeat:"no-repeat",backgroundPosition:"right bottom",maskImage:"linear-gradient(to right,transparent 0%,transparent 24%,black 64%)",WebkitMaskImage:"linear-gradient(to right,transparent 0%,transparent 24%,black 64%)"}}/>
   <div aria-hidden="true" className="absolute bottom-0 right-0 h-[180px] w-full min-[560px]:hidden" style={{backgroundImage:"url('/catalog-hero.webp')",backgroundSize:"auto 100%",backgroundRepeat:"no-repeat",backgroundPosition:"right bottom",maskImage:"linear-gradient(to bottom,transparent 0%,black 24%)",WebkitMaskImage:"linear-gradient(to bottom,transparent 0%,black 24%)"}}/>
   <div className="relative mx-auto w-full max-w-[1440px] px-4 pt-5 pb-[180px] min-[560px]:min-h-[300px] min-[560px]:pb-6 sm:px-6 sm:pt-6 lg:px-10 lg:py-8">
    <nav aria-label="Breadcrumb" className="mb-2 text-xs text-[#735748]"><a href="/">Beranda</a> / {category?<><a href="/katalog">Katalog</a> / {category}</>:'Katalog'}</nav>
    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#873c29] md:text-xs">Katalog Produk</p>
    <h1 className="max-w-3xl min-[560px]:max-w-[55%] lg:max-w-[58%] font-serif text-[28px] font-bold leading-tight text-[#542d1d] sm:text-[30px] lg:text-[42px]">{seo.heading}</h1>
    <p className="mt-2 max-w-2xl min-[560px]:max-w-[49%] lg:max-w-[58%] text-sm font-medium text-[#633d2d] lg:text-lg">{seo.subtitle}</p>
    <p className="mt-3 max-w-[580px] min-[560px]:w-[48%] lg:w-[52%] border-l-2 border-[#96382e] pl-3 text-xs leading-relaxed text-[#594235] md:text-sm">{seo.intro}</p>
   </div>
  </section>
  <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-6 md:px-10 md:py-6">
   <Catalog key={path+':'+page} initialCategory={category} initialPage={page}/>
   <section aria-label="Panduan furniture" className="mt-12 rounded-2xl border border-[#eadfd3] bg-[#f5ede1] bg-cover bg-center bg-no-repeat p-6 sm:p-8 md:p-12" style={{backgroundImage:"linear-gradient(rgba(248,241,231,.22),rgba(248,241,231,.22)),url('/catalog-editorial-bg.webp')"}}>
    <header className="mb-7 text-center md:mb-10"><div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-[#96572f]"><span className="h-px w-10 bg-[#b78c65]"/>Artikel &amp; Panduan<span className="h-px w-10 bg-[#b78c65]"/></div><h2 className="mt-3 font-serif text-3xl font-bold text-[#542d1d] md:text-5xl">Wawasan Furniture</h2><div className="mt-4 flex items-center justify-center gap-3 text-[#96572f]"><span className="h-px w-16 bg-[#c7a27e]"/><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7"><path d="M3 21C9 15 14 10 21 3M8 16C3 9 9 4 14 5c1 6-1 9-6 11M13 12c1-7 5-9 9-9-1 6-4 9-9 9"/></svg><span className="h-px w-16 bg-[#c7a27e]"/></div></header><div className="grid gap-x-8 md:grid-cols-2">{seo.sections.map(([heading,body],i)=><article key={heading} className="flex items-start gap-3 border-b border-[#d9bea2] py-6 last:border-b-0 md:gap-5 md:py-7 md:[&:nth-last-child(2)]:border-b-0 md:even:border-l md:even:pl-8"><div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#efdbc1] text-[#96572f] md:h-14 md:w-14"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8"><path d={['M2 11 12 3l10 8 M5 10v11h14V10 M10 21v-7h4v7','M5 12V6a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v6 M5 12a2 2 0 0 0-3 2v4h20v-4a2 2 0 0 0-3-2v3H5z M5 18v3 M19 18v3','M4 8 16 3a4 4 0 0 1 3 7L7 15 M5 15l12-5a4 4 0 0 1 3 7L8 22 M4 8a4 4 0 1 0 3 7 4 4 0 0 0-3-7 M5 15a4 4 0 1 0 3 7 4 4 0 0 0-3-7','M2 3h3l3 13h11l3-10H6 M9 20h.01 M18 20h.01'][i%4]}/></svg></div><div className="min-w-0"><h3 className="border-l border-[#b78c65] pl-3 font-serif text-lg font-semibold leading-snug text-[#6f392b] md:text-xl">{heading}</h3><p className="mt-3 text-[15px] leading-[1.65] text-[#49392f]">{body}</p></div></article>)}</div>
    <div className="my-6 flex items-center gap-4"><span className="h-px flex-1 bg-[#d9bea2]"/><img src="/akoor-logo-transparant.png" alt="" width="28" height="28" className="h-7 w-7 object-contain"/><span className="h-px flex-1 bg-[#d9bea2]"/></div>
    <nav aria-label="Jelajahi kategori furniture" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-[#6f392b]"><a href="/katalog" className={'rounded-full border border-[#a9774c] px-5 py-2 '+(!category?'bg-[#874820] text-white':'bg-[#fff8ef]/80')}>Semua Produk</a>{categories.map(c=><a key={c} href={categoryUrl(c)} className={'rounded-full border border-[#a9774c] px-5 py-2 '+(category===c?'bg-[#874820] text-white':'bg-[#fff8ef]/80')}>{c}</a>)}</nav>
   </section>
  </div>
 </main>
}
