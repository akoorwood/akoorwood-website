import SiteHeader from '../../components/site-header'
import { products } from '../../lib/products'
import { categoryUrl } from '../../lib/catalog-seo'
import Catalog from './catalog'
import { catalogPageSize as pageSize } from '../../lib/catalog-pagination'
const base='https://www.akoorwood.com'
export function seoMetadata(seo,path,page=1) {
 const title=seo.title+(page>1?' - Halaman '+page:'')
 const url=path+(page>1?'?page='+page:'')
 return {title:path==='/katalog'?{absolute:title}:title,description:seo.description,alternates:{canonical:url},openGraph:{type:'website',locale:'id_ID',siteName:'Akoor Wood',title,description:seo.description,url},twitter:{card:'summary',title,description:seo.description}}
}
export function resolvePage(value,category='') {
 const n=Number(value||1)
 const max=Math.max(1,Math.ceil(products.filter(p=>!category||p.category===category).length/pageSize))
 return Number.isSafeInteger(n)&&n>=1&&n<=max?n:1
}
export default function CatalogLayout({seo,category='',page=1}) {
 const path=categoryUrl(category)
 const items=products.filter(p=>!category||p.category===category).slice((page-1)*pageSize,page*pageSize)
 const schema={'@context':'https://schema.org','@type':'CollectionPage',name:seo.heading,url:base+path+(page>1?'?page='+page:''),description:seo.description,mainEntity:{'@type':'ItemList',itemListElement:items.map((p,i)=>({'@type':'ListItem',position:(page-1)*pageSize+i+1,url:base+'/produk/'+p.slug,name:p.name}))}}
 return <main className="min-h-screen bg-[#f8f5f0] text-[#39291f]">
  <SiteHeader/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Beranda','/'],['Katalog','/katalog'],...(category?[[category,path]]:[])].map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:base+url}))}).replace(/</g,'\\u003c')}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  <section className={'relative isolate flex flex-col sm:flex-row sm:items-center overflow-hidden bg-[#f4eadc] min-h-[240px] sm:min-h-[290px] lg:min-h-[340px]'+(!category?' lg:mx-auto lg:mt-6 lg:w-[calc(100%_-_5rem)] lg:max-w-[1360px] lg:rounded-xl':'')}>
   <img src="/katalog-hero-mobile-final.webp" alt="Ilustrasi showroom furnitur Akoor Wood" fetchPriority="high" className="block h-auto w-full sm:hidden"/>
   <picture aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden sm:block">
    <source media="(min-width:1024px)" srcSet="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/katalog-hero-showroom-desktop.webp"/>
    <img src="https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/katalog-hero-showroom-mobile.webp" alt="" fetchPriority="high" className={'absolute right-0 top-0 h-full w-[78%] object-cover object-right sm:w-[85%] '+(!category?'lg:w-[65%] lg:max-w-none lg:object-cover lg:object-right':'lg:w-auto lg:max-w-none lg:object-contain')+''}/>
   </picture>
   <div aria-hidden="true" className={'absolute inset-0 -z-10 hidden sm:block bg-[linear-gradient(90deg,#f4eadc_0%,#f4eadc_28%,rgba(244,234,220,.94)_42%,rgba(244,234,220,.25)_62%,transparent_76%)] '+(!category?'lg:bg-[linear-gradient(90deg,#f4eadc_0%,#f4eadc_35%,rgba(244,234,220,.96)_39%,rgba(244,234,220,.75)_45%,rgba(244,234,220,.25)_53%,transparent_63%)]':'lg:bg-[linear-gradient(90deg,#f4eadc_0%,#f4eadc_28%,rgba(244,234,220,.96)_36%,rgba(244,234,220,.75)_43%,rgba(244,234,220,.25)_50%,transparent_58%)]')+''}/>
   <div className="relative mx-auto w-full max-w-[1440px] px-6 py-7 sm:px-6 sm:py-7 lg:px-10 lg:py-8">
    <nav aria-label="Breadcrumb" className="mb-2 text-xs text-[#735748]"><a href="/">Beranda</a> / {category?<><a href="/katalog">Katalog</a> / {category}</>:'Katalog'}</nav>
    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#873c29] md:text-xs">Katalog Produk</p>
    <h1 className="sm:max-w-[58%] lg:max-w-[53%] font-serif text-2xl font-bold leading-tight text-[#542d1d] sm:text-[30px] lg:text-[42px]">{seo.heading}</h1>
    <p className="mt-2 sm:max-w-[54%] lg:max-w-[53%] text-sm sm:text-sm font-medium text-[#633d2d] lg:text-lg">{seo.subtitle}</p>
    <p className="mt-3 max-w-[580px] w-full sm:w-[54%] lg:w-[48%] border-l-2 border-[#96382e] pl-2 sm:pl-3 text-sm sm:text-xs leading-relaxed text-[#594235] md:text-sm">{seo.intro}</p>
   </div>
  </section>
  <div className="mx-auto max-w-[1440px] px-3 py-4 sm:px-6 md:px-10 md:py-6">
   <Catalog key={path+':'+page} initialCategory={category} initialPage={page}/>
   <section aria-labelledby="catalog-guide-title" className="mt-12 border-t border-[#e3d8cc] px-2 py-10 text-center sm:py-12">
    <h2 id="catalog-guide-title" className="font-serif text-2xl font-semibold text-[#542d1d] md:text-3xl">Artikel &amp; Panduan</h2>
    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#66564b] md:text-base">Kenali karakter kayu, temukan inspirasi interior, dan pelajari cara memilih serta merawat furnitur Anda.</p>
    <a href="/artikel" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#96382e] px-6 py-3 text-sm font-semibold text-[#96382e] transition-colors hover:bg-[#96382e] hover:text-white">Jelajahi Artikel &amp; Panduan <span aria-hidden="true">→</span></a>
   </section>
  </div>
 </main>
}
