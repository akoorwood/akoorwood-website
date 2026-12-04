import { notFound } from 'next/navigation'
import SiteHeader from '../../../components/site-header'
import { getPublishedArticle } from '../../../lib/articles'

const illustrations = {
  "keunggulan-kayu-jati-untuk-furnitur": [
    "serat-jati",
    "teras-gubal",
    "sambungan-jati"
  ],
  "perbedaan-kayu-jati-dan-mahoni": [
    "002-ilustrasi-sampel-kayu",
    "002-ilustrasi-serat"
  ],
  "keunikan-serat-kayu-alami": [
    "003-variasi-serat",
    "003-variasi-warna-kayu"
  ],
  "panduan-ukuran-meja-makan": [
    "004-meja-makan-bulat",
    "004-meja-makan-persegi-panjang"
  ],
  "furnitur-custom-vs-siap-pakai": [
    "005-inspirasi-desain-meja",
    "005-pilihan-warna-finishing"
  ],
  "cara-memilih-kursi-makan": [
    "006-detail-sandaran-dan-lengan",
    "006-konstruksi-kursi"
  ],
  "furnitur-kayu-rumah-minimalis-modern": [
    "007-interior-kayu-alami",
    "007-kamar-tidur-kayu"
  ],
  "mengenal-konsep-interior-japandi": [
    "008-interior-netral",
    "008-ruang-makan-japandi"
  ],
  "menata-ruang-tamu-kecil": [
    "009-bangku-penyimpanan",
    "009-meja-penyimpanan"
  ],
  "cara-merawat-furnitur-kayu-jati": [
    "010-perawatan-permukaan",
    "010-ilustrasi-pelapisan"
  ],
  "kesalahan-membersihkan-furnitur-kayu": [
    "011-bahan-pembersih-perlu-dihindari",
    "011-membersihkan-permukaan"
  ],
  "melindungi-furnitur-kayu-dari-kelembapan": [
    "012-ilustrasi-tetes-air",
    "012-jendela-saat-hujan"
  ]
}
const imageBase = 'https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/'

export async function generateMetadata({ params }) {
  const a = await getPublishedArticle(params.slug)
  if (!a) return { title: 'Artikel tidak ditemukan', robots: { index: false } }
  return { title: a.title + ' | Akoor Wood', description: a.excerpt, alternates: { canonical: '/artikel/' + encodeURIComponent(a.slug) } }
}
export default async function ArticlePage({ params }) {
  const a = await getPublishedArticle(params.slug)
  if (!a) notFound()
  return <main className="min-h-screen bg-[#faf7f2] text-[#4b3025]">
    <SiteHeader />
    <article className="mx-auto max-w-3xl px-6 py-16">
      <a href="/artikel" className="text-sm text-[#96382e]">← Semua Artikel</a>
      <p className="mt-8 text-xs font-semibold uppercase tracking-wider">{a.category}</p>
      <h1 className="mt-3 text-4xl font-semibold">{a.title}</h1>
      <p className="mt-4 text-lg text-[#66564b]">{a.excerpt}</p>
      {a.image && <img src={a.image} alt={a.imageAlt || ''} width={800} height={600} className="mt-8 w-full rounded-xl"/>}
      <div className="mt-8 space-y-5 leading-relaxed">{a.paragraphs.map((p,i)=>{const files=illustrations[a.slug] || []; const file=i===1?files[0]:i===3?files[1]:i===5?files[2]:null; return <div key={i} className="space-y-5"><p>{p}</p>{file && <figure><img src={imageBase+file+'.webp'} alt={file.replace(/^\d+-/,'').replace(/-/g,' ')} loading="lazy" className="w-full rounded-xl"/><figcaption className="mt-2 text-sm text-[#66564b]">Ilustrasi editorial</figcaption></figure>}</div>})}</div>
      <a href="/katalog" className="mt-10 inline-block rounded-full border border-[#96382e] px-6 py-3 text-[#96382e]">Jelajahi Katalog</a>
    </article>
  </main>
}
