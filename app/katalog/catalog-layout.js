import Link from 'next/link'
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
 return <main className="min-h-screen bg-[#fdfdfc] text-[#27332f]">
  <SiteHeader/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Beranda','/'],['Katalog','/katalog'],...(category?[[category,path]]:[])].map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:base+url}))}).replace(/</g,'\\u003c')}}/>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
  <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
   <section className="border-b border-[#e4e8e6] py-6 sm:py-8">
    <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#65726c]"><Link prefetch={false} className="hover:text-[#a33b32]" href="/">Beranda</Link><span aria-hidden="true">/</span>{category?<><Link prefetch={false} className="hover:text-[#a33b32]" href="/katalog">Katalog</Link><span aria-hidden="true">/</span><span aria-current="page">{category}</span></>:<span aria-current="page">Katalog</span>}</nav>
    <h1 className="max-w-3xl text-[clamp(1.65rem,3.8vw,2.75rem)] font-semibold leading-[1.12] tracking-[-.035em]">{seo.heading}</h1>
    <p className="mt-2 max-w-3xl text-base font-medium text-[#394b49] sm:text-lg">{seo.subtitle}</p>
    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#65726c]">{seo.intro}</p>
   </section>
   <div className="py-5 sm:py-7">
   <Catalog key={path+':'+page} initialCategory={category} initialPage={page}/>
   <section aria-labelledby="catalog-guide-title" className="mt-10 border-t border-[#e4e8e6] px-2 py-10 text-center sm:py-12">
    <h2 id="catalog-guide-title" className="text-2xl font-semibold tracking-tight md:text-3xl">Artikel &amp; Panduan</h2>
    <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#65726c] md:text-base">Kenali karakter kayu, temukan inspirasi interior, dan pelajari cara memilih serta merawat furnitur Anda.</p>
    <Link prefetch={false} href="/artikel" className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#a33b32] px-6 py-3 text-sm font-semibold text-[#a33b32] transition-colors hover:bg-[#a33b32] hover:text-white">Jelajahi Artikel &amp; Panduan <span aria-hidden="true">→</span></Link>
   </section>
   </div>
  </div>
 </main>
}
