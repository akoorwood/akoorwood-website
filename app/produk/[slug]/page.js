import { notFound } from 'next/navigation'
import SiteHeader from '../../../components/site-header'
import { products, formatPrice } from '../../../lib/products'
import Gallery from './gallery'

export function generateStaticParams() {
  return products.map(p => ({ slug: p.slug }))
}
export function generateMetadata({ params }) {
  const p = products.find(p => p.slug === params.slug)
  if (!p) return {}
  const url = '/produk/' + p.slug
  return { title: p.seoTitle, description: p.description, alternates: { canonical: url }, openGraph: { title: p.seoTitle + ' | Akoor Wood', description: p.description, url, images: [p.images[0]] }, twitter: { card: 'summary_large_image', title: p.seoTitle, description: p.description, images: [p.images[0]] } }
}
export default function ProductPage({ params }) {
  const p = products.find(p => p.slug === params.slug)
  if (!p) notFound()
  const wa = 'https://wa.me/6281226162778?text=' + encodeURIComponent('Halo Admin Akoor Wood, saya ingin bertanya tentang ' + p.name + ' (' + p.sku + ').')
  return <main className="min-h-screen bg-[#f8f5f0] text-[#39291f]">
    <SiteHeader />
    <div className="mx-auto max-w-6xl px-5 py-8 md:py-12">
      <nav className="mb-6 text-sm text-[#806e61]"><a href="/">Beranda</a> / <a href="/#catalog">Katalog</a> / {p.name}</nav>
      <div className="grid gap-8 md:grid-cols-2 md:gap-12">
        <Gallery images={p.images} title={p.seoTitle} />
        <div className="py-2">
          <p className="text-sm font-semibold text-[#a66e50]">{p.category}</p>
          <h1 className="mt-3 text-3xl font-semibold md:text-4xl">{p.name}</h1>
          <p className="mt-2 text-sm text-[#806e61]">SKU: {p.sku}</p>
          <p className="mt-6 text-3xl font-semibold text-[#6f392b]">{formatPrice(p.price)}</p>
          <p className="mt-1 text-sm text-[#806e61]">Harga per unit</p>
          <p className="mt-6 leading-relaxed">{p.description}</p>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-xl bg-[#bd101b] px-5 py-4 text-center font-semibold text-white">Tanya via WhatsApp</a>
          <p className="mt-3 text-sm text-[#806e61]">Konfirmasi ketersediaan, kebutuhan custom, dan pengiriman dengan admin.</p>
          <div className="mt-8 rounded-xl border border-[#eadfd3] bg-white p-5">
            <h2 className="text-xl font-semibold">Spesifikasi Produk</h2>
            <dl className="mt-4 divide-y divide-[#eadfd3] text-sm">{[['Material',p.material],['Panjang',p.dimensions.length+' cm'],['Lebar',p.dimensions.width+' cm'],['Tinggi',p.dimensions.height+' cm'],['Finishing',p.finishing],['Bahan jok',p.upholstery]].filter(([,v])=>v).map(([k,v])=><div key={k} className="flex justify-between gap-4 py-3"><dt className="text-[#806e61]">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}</dl>
          </div>
        </div>
      </div>
      <a href="/#catalog" className="mt-10 inline-block text-sm font-semibold text-[#6f392b]">← Kembali ke katalog</a>
    </div>
  </main>
}
