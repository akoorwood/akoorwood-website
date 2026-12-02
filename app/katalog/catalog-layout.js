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
  <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
   <nav aria-label="Breadcrumb" className="mb-5 text-sm text-[#806e61]"><a href="/">Beranda</a> / {category?<><a href="/katalog">Katalog</a> / {category}</>:'Katalog'}</nav>
   <h1 className="text-3xl font-semibold text-[#6f392b] md:text-4xl">{seo.heading}</h1>
   <p className="mt-3 font-medium text-[#6f392b]">{seo.subtitle}</p>
   <p className="mb-8 mt-2 max-w-3xl text-sm leading-relaxed text-[#66564b] md:text-base">{seo.intro}</p>
   <Catalog key={path+':'+page} initialCategory={category} initialPage={page}/>
   <section className="mt-14 border-t border-[#eadfd3] pt-8">
    <div className="grid gap-8 md:grid-cols-2">{seo.sections.map(([heading,body])=><div key={heading}><h2 className="text-xl font-semibold text-[#6f392b]">{heading}</h2><p className="mt-3 leading-relaxed text-[#66564b]">{body}</p></div>)}</div>
    <nav aria-label="Jelajahi kategori furniture" className="mt-8 flex flex-wrap gap-3"><a href="/katalog" className="underline">Semua Produk</a>{categories.map(c=><a key={c} href={categoryUrl(c)} className="underline">{c}</a>)}</nav>
   </section>
  </div>
 </main>
}
