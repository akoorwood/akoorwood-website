import { notFound } from 'next/navigation'
import SiteHeader from '../../../components/site-header'
import { products, formatPrice } from '../../../lib/products'
import Gallery from './gallery'
import ProductCustomization from '../../../components/product-customization'
import { ProductOrder } from '../../../components/cart'

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }))
}
export function generateMetadata({ params }) {
  const p = products.find(p => p.slug === params.slug)
  if (!p) return {}
  const url = '/produk/' + p.slug
  const description = p.seoTitle + ' dari Akoor Wood. Kayu jati, finishing ' + p.finishing + '. Konsultasikan pilihan furniture Anda.'
  return { title: p.seoTitle, description, alternates: { canonical: url }, openGraph: { title: p.seoTitle + ' | Akoor Wood', description, url, images: [p.images[0]] }, twitter: { card: 'summary_large_image', title: p.seoTitle, description, images: [p.images[0]] } }
}
export default function ProductPage({ params }) {
  const p = products.find(p => p.slug === params.slug)
  if (!p) notFound()
  return <main className="min-h-screen bg-[#f8f5f0] text-[#39291f]">
    <SiteHeader />
    <div className="mx-auto max-w-6xl px-5 py-8 md:py-12">
      <nav className="mb-6 text-sm text-[#806e61]"><a href="/">Beranda</a> / <a href="/katalog">Katalog</a> / {p.name}</nav>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <Gallery images={p.images} title={p.seoTitle} />
        <div className="py-2">
          <p className="text-sm font-semibold text-[#a66e50]">{p.category}</p>
          <h1 className="mt-3 text-3xl font-semibold md:text-4xl">{p.name}</h1>
          <p className="mt-2 text-sm text-[#806e61]">SKU: {p.sku}</p>
          <p className="mt-6 text-3xl font-semibold text-[#6f392b]">{formatPrice(p.price)}</p>
          <p className="mt-1 text-sm text-[#806e61]">Harga per unit</p>
          <div className="mt-6 space-y-3 leading-relaxed">{p.description.split(/\n\n+/).map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div>
          <ProductOrder product={p} />
          <p className="mt-3 text-sm text-[#806e61]">Konfirmasi ketersediaan, kebutuhan custom, dan pengiriman dengan admin.</p>
        </div>
      </div>
      <div className="grid items-start gap-6 md:grid-cols-2 md:gap-12">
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
