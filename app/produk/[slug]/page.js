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
    <div className="mx-auto max-w-[1200px] px-4 py-5 sm:px-6 lg:px-8 md:py-7">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 py-2 text-sm">
        <Link prefetch={false} href="/" aria-label="Beranda" className="text-[#596761]"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 10 9-7 9 7M5 9v12h5v-7h4v7h5V9"/></svg></Link><span aria-hidden="true" className="text-[#809089]">›</span><Link prefetch={false} href="/katalog">Produk</Link><span aria-hidden="true" className="text-[#809089]">›</span><Link prefetch={false} href={categoryUrl(p.category)}>{p.category}</Link><span aria-hidden="true" className="text-[#809089]">›</span><span aria-current="page">{p.name}</span>
      </nav>
      <div className="grid items-start gap-6 lg:grid-cols-[51%_minmax(0,1fr)] lg:gap-10">
        <Gallery key={p.slug} images={p.images} variants={Object.fromEntries(p.images.filter(src=>imageManifest[src]).map(src=>[src,imageManifest[src]]))} title={seoTitle(p)} sku={p.sku} />
        <div className="min-w-0">
          <Link prefetch={false} href={categoryUrl(p.category)} className="inline-block rounded-full bg-[#f4f6f5] px-3 py-1.5 text-sm font-semibold text-[#596761]">{p.category}</Link>
          <h1 className="mt-2 font-sans text-3xl font-bold leading-tight tracking-tight md:text-5xl">{p.name}</h1>
          <div className="mt-4 space-y-3 text-[15px] leading-relaxed"><p>{p.detailIntro || p.shortDescription || p.description.split(/\n\n+/)[0]}</p></div>
          <div className="mt-5 border-t border-[#e4e8e6] pt-3"><p className="text-3xl font-bold text-[#a33b32]">{formatPrice(p.price)}</p><p className="text-xs text-[#65726c]">Harga per unit · SKU: {p.sku}</p></div>
          <dl className="mt-4 grid grid-cols-2 gap-2.5 text-sm">{[['layers','Material',p.material],['brush','Finishing',p.finishing],['ruler','Ukuran',[p.dimensions.length,p.dimensions.width,p.dimensions.height].filter(v=>v!=null).join(' × ')+' cm'],['settings','Custom',[p.upholstery?'Kain jok':null,p.customFinishing!==false?'Finishing':null].filter(Boolean).join(', ')]].filter(([, ,v])=>v).map(([icon,k,v])=><div key={k} className="flex min-w-0 items-center gap-2 rounded-lg bg-[#f4f6f5] p-2.5 sm:gap-3 sm:p-3"><span className="shrink-0 text-[#596761]"><DetailIcon type={icon}/></span><div className="min-w-0"><dt className="text-xs text-[#596761]">{k}</dt><dd className="mt-0.5 break-words text-xs font-medium leading-snug sm:text-sm">{v}</dd></div></div>)}</dl>
          <ProductOrder product={p} />
        </div>
      </div>
      <div className="mt-8 grid items-start gap-5 lg:grid-cols-[62%_minmax(0,1fr)]">
        <ProductTabs product={p}/>
        <aside className="flex items-center gap-4 rounded-xl bg-[#f4f6f5] p-4 sm:gap-5 sm:p-6"><svg aria-hidden="true" focusable="false" viewBox="0 0 150 150" className="h-auto w-[88px] shrink-0 sm:w-28 xl:w-[136px]" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="aw-paper" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#eaf0e9"/><stop offset="1" stopColor="#dfe7df"/></linearGradient><linearGradient id="aw-wood" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d0a577"/><stop offset=".55" stopColor="#b9824e"/><stop offset="1" stopColor="#a66d40"/></linearGradient><pattern id="aw-weave" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 .6H3 M.6 0V3" stroke="#d4dfc9" strokeWidth=".38" opacity=".48"/></pattern><filter id="aw-shadow" x="-30%" y="-30%" width="170%" height="180%"><feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#435346" floodOpacity=".16"/></filter></defs><rect width="150" height="150" rx="13" fill="url(#aw-paper)"/><g transform="rotate(-8 69 64)" filter="url(#aw-shadow)"><rect x="22" y="14" width="88" height="106" rx="2" fill="#faf9f3" stroke="#d2d9cb" strokeWidth=".8"/><g fill="none" stroke="#5a6d60" strokeWidth=".65" opacity=".42"><path d="M36 24V103 M47 24V103 M58 24V103 M69 24V103 M80 24V103 M91 24V103 M102 24V103 M29 32H103 M29 43H103 M29 54H103 M29 65H103 M29 76H103 M29 87H103 M29 98H103"/></g><g fill="none" stroke="#52665a" strokeLinejoin="round" strokeLinecap="round"><path d="M47 91L53 66M86 91L79 68M53 66L48 38Q48 34 52 34L56 34Q59 34 60 39L65 62M79 68L92 37Q94 33 97 35L99 37L88 65" strokeWidth="1.6"/><path d="M52 37Q77 31 95 36M58 53Q77 47 91 51M58 62L79 60Q87 59 89 63L87 69Q70 74 54 70L51 67Q50 64 58 62Z" strokeWidth="1.4"/><path d="M41 55L54 53L60 56M41 55L47 91M81 56L90 54L94 56M94 56L86 91" strokeWidth="1.4"/><path d="M33 32V92M31 35L35 31M31 94L35 90M41 100H94M43 98L40 102M94 98L91 102" strokeWidth=".75" opacity=".7"/></g></g><g filter="url(#aw-shadow)" transform="rotate(-19 95 104)"><rect x="76" y="78" width="32" height="53" rx="2.2" fill="#88613e"/><rect x="76" y="75" width="32" height="53" rx="2.2" fill="url(#aw-wood)"/><g fill="none" stroke="#875a36" strokeWidth=".65" opacity=".5"><path d="M81 78Q86 92 81 125M87 78Q83 91 90 105T89 125M94 78Q100 96 94 125M100 78Q104 91 101 105T103 125"/></g></g><g filter="url(#aw-shadow)" transform="rotate(12 109 104)"><rect x="93" y="76" width="32" height="53" rx="2" fill="#73816b"/><rect x="93" y="76" width="32" height="53" rx="2" fill="url(#aw-weave)"/><path d="M96 79H122V125H96Z" fill="none" stroke="#b2c0a3" strokeWidth=".65" strokeDasharray="1.4 1.4"/></g><g filter="url(#aw-shadow)" transform="rotate(34 118 111)"><rect x="107" y="89" width="28" height="44" rx="2" fill="#e4d6c5"/><rect x="107" y="89" width="28" height="44" rx="2" fill="url(#aw-weave)" opacity=".7"/><path d="M110 92H132V130H110Z" fill="none" stroke="#b9a891" strokeWidth=".65" strokeDasharray="1.4 1.4"/></g></svg><div className="min-w-0"><h2 className="text-xl font-semibold">Custom Furniture</h2><p className="mt-2 text-sm leading-relaxed">Ukuran, warna finishing, dan pilihan kain jok dapat didiskusikan sesuai konsep ruang Anda.</p><Link prefetch={false} href="/custom" className="mt-4 inline-flex rounded-lg border border-[#a33b32] px-4 py-2 text-sm font-semibold text-[#a33b32] transition-colors hover:bg-[#a33b32] hover:text-white">Ajukan Custom →</Link></div></aside>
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
              <Link prefetch={false} href={'/produk/'+item.slug}><ResponsiveImage sizes="(min-width: 1280px) 212px, (min-width: 640px) 25vw, calc(50vw - 22px)" src={item.images[0]} alt={item.seoTitle} width={1080} height={1350} loading="lazy" className="aspect-[4/5] w-full object-contain bg-[#ffffff]" /></Link>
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
