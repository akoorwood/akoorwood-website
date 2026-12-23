import imageManifest from '../../../lib/responsive-images.generated.json'
import ResponsiveImage from '../../../components/responsive-image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SiteHeader from '../../../components/site-header'
import { products, formatPrice } from '../../../lib/products'
import Gallery from './gallery'
import ProductTabs, { DetailIcon } from './product-tabs'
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
  return <main className="min-h-screen bg-[#ffffff] text-[#27332f]">
    <SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:json(schema)}} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:json(crumbs)}} />
    <div className="mx-auto max-w-[1344px] px-4 py-5 sm:px-6 lg:px-8 md:py-7">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 py-2 text-sm">
        <Link prefetch={false} href="/" aria-label="Beranda" className="text-[#596761]"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/></svg></Link><span aria-hidden="true" className="text-[#809089]">›</span><Link prefetch={false} href="/katalog">Produk</Link><span aria-hidden="true" className="text-[#809089]">›</span><Link prefetch={false} href={categoryUrl(p.category)}>{p.category}</Link><span aria-hidden="true" className="text-[#809089]">›</span><span aria-current="page">{p.name}</span>
      </nav>
      <div className="grid items-start gap-6 lg:grid-cols-[51%_minmax(0,1fr)] lg:gap-10">
        <Gallery key={p.slug} images={p.images} variants={Object.fromEntries(p.images.filter(src=>imageManifest[src]).map(src=>[src,imageManifest[src]]))} title={seoTitle(p)} sku={p.sku} />
        <div className="min-w-0">
          <Link prefetch={false} href={categoryUrl(p.category)} className="inline-block rounded-full bg-[#f4f6f5] px-3 py-1.5 text-sm font-semibold text-[#596761]">{p.category}</Link>
          <h1 className="mt-2 font-sans text-3xl font-bold leading-tight tracking-tight md:text-5xl">{p.name}</h1>
          <div className="mt-4 space-y-3 text-[15px] leading-relaxed"><p>{p.shortDescription || p.description.split(/\n\n+/)[0]}</p></div>
          <div className="mt-5 border-t border-[#e4e8e6] pt-3"><p className="text-3xl font-bold text-[#a33b32]">{formatPrice(p.price)}</p><p className="text-xs text-[#65726c]">Harga per unit · SKU: {p.sku}</p></div>
          <dl className="mt-4 space-y-3 text-sm md:text-base">{[['layers','Material',p.material],['brush','Finishing',p.finishing],['ruler','Ukuran',[p.dimensions.length,p.dimensions.width,p.dimensions.height].filter(v=>v!=null).join(' × ')+' cm'],['settings','Custom',[p.upholstery?'Kain jok':null,p.customFinishing!==false?'Finishing':null].filter(Boolean).join(', ')]].filter(([, ,v])=>v).map(([icon,k,v])=><div key={k} className="grid grid-cols-[24px_100px_1fr] items-start gap-3"><span className="text-[#596761]"><DetailIcon type={icon}/></span><dt className="font-medium">{k}</dt><dd>{v}</dd></div>)}</dl>
          <ProductOrder product={p} />
        </div>
      </div>
      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[62%_minmax(0,1fr)]">
        <ProductTabs product={p}/>
        <aside className="flex items-center gap-4 rounded-xl bg-[#f4f6f5] p-4 sm:gap-5 sm:p-6"><svg aria-hidden="true" focusable="false" viewBox="0 0 144 136" fill="none" className="w-[88px] shrink-0 sm:w-28" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="138" height="130" rx="26" fill="#e4ece8"/><ellipse cx="66" cy="118" rx="43" ry="5" fill="#cbd8d1"/><g stroke="#674c3b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M32 78 24 115M73 80 80 115M44 78 39 109M91 72 97 104" strokeWidth="4.4"/><path d="M30 75 76 82 96 72 50 65Z" fill="#ac8159"/><path d="M30 75v8l46 7 20-10v-8l-20 10Z" fill="#a8794f"/><path d="m41 68-4-42q-1-8 7-10l36 1q7 0 8 7l2 45" fill="#b78b60"/><path d="m45 61-3-35q0-5 5-5l27 1q6 0 7 5l2 36" fill="#e5dace"/><path d="m31 69 19-9 39 3 6 8-20 8-44-7Z" fill="#f4ede2"/><path d="M31 69v6l44 7 20-9v-2l-20 8Z" fill="#dfcfb9"/><path d="M30 65 31 48 45 50M80 59l1-15 14-5M31 48l17 1M81 44l16-5" strokeWidth="4.2"/></g><g stroke="#536a60" strokeWidth="1.5" strokeLinejoin="round"><path d="M100 100 88 74q-1-3 2-4l10-5q3-1 4 2l13 27Z" fill="#83977d"/><path d="m100 100 2-31q0-3 3-3l12 1q3 0 3 3l-2 31Z" fill="#c9a68d"/><path d="m100 100 13-27q1-3 4-1l11 5q2 1 1 4l-13 27Z" fill="#dcd3c2"/><path d="M101 99 125 88q3-1 4 2l5 11q1 3-2 4l-27 12Z" fill="#a35d49"/><circle cx="104" cy="104" r="2.3" fill="#f6f1e9"/></g><path d="M12 43V34h9M12 52v5h9M104 17h15v14" stroke="#879c91" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 4"/></svg><div className="min-w-0"><h2 className="text-xl font-semibold">Custom Furniture</h2><p className="mt-2 text-sm leading-relaxed">Ukuran, warna finishing, dan pilihan kain jok dapat didiskusikan sesuai konsep ruang Anda.</p><Link prefetch={false} href="/custom" className="mt-4 inline-flex rounded-lg border border-[#a33b32] px-4 py-2 text-sm font-semibold text-[#a33b32] transition-colors hover:bg-[#a33b32] hover:text-white">Ajukan Custom →</Link></div></aside>
      </div>
      {/* ProductCustomization temporarily hidden on product detail. */}
      <section aria-labelledby="related-title" className="mt-16 border-t border-[#e4e8e6] pt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="related-title" className="text-2xl font-semibold text-[#27332f] md:text-3xl">Produk Terkait</h2>
          <Link prefetch={false} href="/katalog" className="text-sm font-semibold text-[#a33b32] hover:underline">Lihat Semua Produk →</Link>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          {products.filter(item => item.sku !== p.sku).sort((a,b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0,5).map(item => (
            <article key={item.sku} className="flex flex-col overflow-hidden rounded-xl border border-[#e4e8e6] bg-white shadow-sm">
              <Link prefetch={false} href={'/produk/'+item.slug}><ResponsiveImage sizes="(min-width: 1280px) 240px, (min-width: 640px) 25vw, calc(50vw - 22px)" src={item.images[0]} alt={item.seoTitle} width={1080} height={1350} loading="lazy" className="aspect-[4/5] w-full object-contain bg-[#ffffff]" /></Link>
              <div className="flex flex-1 flex-col p-3">
                <p className="text-xs text-[#65726c]">{item.category}</p>
                <h3 className="mt-2 text-sm font-semibold"><Link prefetch={false} href={'/produk/'+item.slug}>{item.name}</Link></h3>
                <p className="mt-2 text-sm font-semibold text-[#a33b32]">{formatPrice(item.price)}</p>
                <div className="mt-auto pt-4"><Link prefetch={false} href={'/produk/'+item.slug} className="block rounded-lg bg-[#a33b32] px-2 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#873027] sm:text-sm">Lihat Detail</Link></div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Link prefetch={false} href="/katalog" className="mt-10 inline-block text-sm font-semibold text-[#27332f]">← Kembali ke katalog</Link>
    </div>
  </main>
}
