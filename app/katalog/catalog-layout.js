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
  <section className="relative isolate overflow-hidden bg-[#f4eadc]">
   <div aria-hidden="true" className="absolute inset-y-0 right-0 w-full bg-cover bg-right md:w-[65%]" style={{backgroundImage:"url('/akoor-hero-interior.png')",maskImage:"linear-gradient(to right, transparent 0%, rgba(0,0,0,.15) 12%, rgba(0,0,0,.65) 38%, black 70%)",WebkitMaskImage:"linear-gradient(to right, transparent 0%, rgba(0,0,0,.15) 12%, rgba(0,0,0,.65) 38%, black 70%)"}}/>
   <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#f4eadc] via-[#f4eadc]/80 to-[#f4eadc]/35 md:via-[#f4eadc]/30 md:to-transparent"/>
   <div className="relative mx-auto max-w-[1440px] px-4 py-5 sm:px-6 md:px-10 md:py-8">
    <nav aria-label="Breadcrumb" className="mb-2 text-xs text-[#735748]"><a href="/">Beranda</a> / {category?<><a href="/katalog">Katalog</a> / {category}</>:'Katalog'}</nav>
    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#873c29] md:text-xs">Katalog Produk</p>
    <h1 className="max-w-3xl font-serif text-[28px] font-bold leading-tight text-[#542d1d] md:text-[42px]">{seo.heading}</h1>
    <p className="mt-2 max-w-2xl text-sm font-medium text-[#633d2d] md:text-lg">{seo.subtitle}</p>
    <p className="mt-3 max-w-[580px] border-l-2 border-[#96382e] pl-3 text-xs leading-relaxed text-[#594235] md:text-sm">{seo.intro}</p>
   </div>
  </section>
  <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-6 md:px-10 md:py-6">
   <Catalog key={path+':'+page} initialCategory={category} initialPage={page}/>
   <section className="mt-12 rounded-2xl border border-[#eadfd3] bg-[#f2e9dd] p-5 md:p-9">
    <div className="grid gap-8 md:grid-cols-2">{seo.sections.map(([heading,body])=><div key={heading}><h2 className="font-serif text-xl font-semibold text-[#6f392b]">{heading}</h2><p className="mt-3 leading-relaxed text-[#66564b]">{body}</p></div>)}</div>
    <nav aria-label="Jelajahi kategori furniture" className="mt-8 flex flex-wrap gap-3"><a href="/katalog" className="underline">Semua Produk</a>{categories.map(c=><a key={c} href={categoryUrl(c)} className="underline">{c}</a>)}</nav>
   </section>
  </div>
 </main>
}
