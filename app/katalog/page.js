import SiteHeader from '../../components/site-header'
import Catalog from './catalog'

export const metadata = {
  title: 'Katalog Furniture Jepara | Akoor Wood',
  description: 'Jelajahi koleksi furniture kayu jati Akoor Wood, dari kursi makan dan kursi santai hingga meja. Temukan pilihan furniture untuk rumah dan usaha Anda.',
  alternates: { canonical: '/katalog' },
}

export default function CatalogPage() {
  return <main className="min-h-screen bg-[#f8f5f0] text-[#39291f]">
    <SiteHeader/>
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
      <nav className="mb-5 text-sm text-[#806e61]"><a href="/">Beranda</a> / Katalog</nav>
      <h1 className="text-3xl font-semibold text-[#6f392b] md:text-4xl">Katalog Furniture</h1>
      <p className="mb-8 mt-3 text-[#66564b]">Temukan furniture yang sesuai dengan ruangan Anda.</p>
      <Catalog/>
    </div>
  </main>
}
