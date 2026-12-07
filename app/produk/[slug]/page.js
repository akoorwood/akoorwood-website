import { notFound } from 'next/navigation'
import SiteHeader from '../../../components/site-header'
import { products, formatPrice } from '../../../lib/products'
import Gallery from './gallery'
import { categoryUrl } from '../../../lib/catalog-seo'

const site = 'https://www.akoorwood.com'
const absolute = path => new URL(path, site).href
const seoTitle = p => p.seoTitle || [p.name, p.category, p.material, 'Jepara'].filter(Boolean).join(' ')
const seoDescription = p => p.seoDescription || `${p.name}, ${p.category.toLowerCase()} ${p.material.toLowerCase()}${p.finishing ? ' dengan finishing '+p.finishing : ''}${p.upholstery ? ' dan jok '+p.upholstery : ''}. Lihat harga dan spesifikasi di Akoor Wood.`
const json = value => JSON.stringify(value).replace(/</g, '\\u003c')
import ProductCustomization from '../../../components/product-customization'
import { ProductOrder } from '../../../components/cart'

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }))
}
export function generateMetadata({ params }) {
  const p = products.find(p => p.slug === params.slug)
  if (!p) return { title: 'Produk tidak ditemukan', robots: { index: false } }
  const url = '/produk/' + p.slug
  const description = seoDescription(p)
  return { title: seoTitle(p), description, alternates: { canonical: url }, openGraph: { title: seoTitle(p) + ' | Akoor Wood', description, url, images: [p.images[0]] }, twitter: { card: 'summary_large_image', title: seoTitle(p), description, images: [p.images[0]] } }
}
export default function ProductPage({ params }) {
  const p = products.find(p => p.slug === params.slug)
  if (!p) notFound()
  const url = absolute('/produk/'+p.slug)
  const schema = {'@context':'https://schema.org','@type':'Product',name:p.name,sku:p.sku,description:p.description,image:p.images.map(absolute),brand:{'@type':'Brand',name:'Akoor Wood'},material:p.material,category:p.category,url,offers:{'@type':'Offer',url,price:p.price,priceCurrency:'IDR'}}
  const crumbs = {'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Beranda','/'],['Katalog','/katalog'],[p.category,categoryUrl(p.category)],[p.name,'/produk/'+p.slug]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:absolute(path)}))}
  return <main className="min-h-screen bg-[#f8f5f0] text-[#39291f]">
    <SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:json(schema)}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:json(crumbs)}} />
    <div className="mx-auto max-w-6xl px-5 py-5 md:py-7">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#806e61]"><a href="/">Beranda</a><span aria-hidden="true">›</span><a href="/katalog">Katalog</a><span aria-hidden="true">›</span><a href={categoryUrl(p.category)}>{p.category}</a><span aria-hidden="true">›</span><span aria-current="page" className="font-medium text-[#39291f]">{p.name}</span></nav>
      <div className="grid items-start gap-6 md:grid-cols-2 md:gap-7">
        <Gallery images={p.images} title={seoTitle(p)} />
        <div className="min-w-0 py-1">
          <p className="inline-block rounded-md bg-[#efe3d7] px-3 py-1 text-xs font-semibold text-[#6f392b]"><a href={categoryUrl(p.category)}>{p.category}</a></p>
          <h1 className="mt-2 text-2xl font-semibold md:text-[28px] md:leading-tight">{p.name}</h1>
          <p className="mt-2 text-sm text-[#806e61]">SKU: {p.sku}</p>
          <p className="mt-4 text-2xl font-semibold text-[#6f392b]">{formatPrice(p.price)}</p>
          <p className="mt-1 text-sm text-[#806e61]">Harga per unit</p>
          <div className="mt-4 space-y-3 text-sm leading-relaxed md:text-[15px]">{p.description.split(/\n\n+/).map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div>
          <ProductOrder product={p} />
          <p className="mt-3 text-sm text-[#806e61]">Konfirmasi ketersediaan, kebutuhan custom, dan pengiriman dengan admin.</p>
        </div>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-2 md:gap-7">
          <ProductCustomization product={p} />
          <div className="mt-8 rounded-xl border border-[#eadfd3] bg-white p-5">
            <h2 className="text-xl font-semibold">Spesifikasi Produk</h2>
            <dl className="mt-4 divide-y divide-[#eadfd3] text-sm">{[['Material',p.material],['Panjang',p.dimensions.length+' cm'],['Lebar',p.dimensions.width+' cm'],['Tinggi',p.dimensions.height+' cm'],['Tinggi Dudukan',p.dimensions.seatHeight != null ? p.dimensions.seatHeight+' cm' : null],['Finishing',p.finishing],['Bahan jok',p.upholstery]].filter(([,v])=>v).map(([k,v])=><div key={k} className="flex justify-between gap-4 py-3"><dt className="text-[#806e61]">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}</dl>
          </div>
      </div>
      <section aria-labelledby="related-title" className="mt-16 border-t border-[#eadfd3] pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="related-title" className="text-2xl font-semibold text-[#6f392b] md:text-3xl">Anda Mungkin Juga Menyukai</h2>
          <a href="/katalog" className="text-sm font-semibold text-[#bd101b] hover:underline">Lihat Semua Produk →</a>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {products.filter(item => item.sku !== p.sku).sort((a,b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0,4).map(item => (
            <article key={item.sku} className="flex flex-col overflow-hidden rounded-xl border border-[#eadfd3] bg-white shadow-sm">
              <a href={'/produk/'+item.slug}><img src={item.images[0]} alt={item.seoTitle} width={1080} height={1350} loading="lazy" className="aspect-[4/5] w-full object-contain bg-[#f8f5f0]" /></a>
              <div className="flex flex-1 flex-col p-3 sm:p-4">
                <p className="text-xs text-[#806e61]">{item.category}</p>
                <h3 className="mt-2 font-semibold"><a href={'/produk/'+item.slug}>{item.name}</a></h3>
                <p className="mt-2 text-sm font-semibold text-[#6f392b]">{formatPrice(item.price)}</p>
                <div className="mt-auto pt-4"><a href={'/produk/'+item.slug} className="block rounded-lg bg-[#bd101b] px-2 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#a30c16] sm:text-sm">Lihat Detail</a></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <a href="/katalog" className="mt-10 inline-block text-sm font-semibold text-[#6f392b]">← Kembali ke katalog</a>
    </div>
  </main>
}
