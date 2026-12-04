import { notFound } from 'next/navigation'
import SiteHeader from '../../../components/site-header'
import { getPublishedArticle, getPublishedArticles } from '../../../lib/articles'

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

const relatedSlugs = {
  "keunggulan-kayu-jati-untuk-furnitur": [
    "perbedaan-kayu-jati-dan-mahoni",
    "keunikan-serat-kayu-alami",
    "cara-merawat-furnitur-kayu-jati"
  ],
  "perbedaan-kayu-jati-dan-mahoni": [
    "keunggulan-kayu-jati-untuk-furnitur",
    "keunikan-serat-kayu-alami",
    "furnitur-custom-vs-siap-pakai"
  ],
  "keunikan-serat-kayu-alami": [
    "keunggulan-kayu-jati-untuk-furnitur",
    "perbedaan-kayu-jati-dan-mahoni",
    "cara-merawat-furnitur-kayu-jati"
  ],
  "panduan-ukuran-meja-makan": [
    "cara-memilih-kursi-makan",
    "furnitur-custom-vs-siap-pakai",
    "menata-ruang-tamu-kecil"
  ],
  "furnitur-custom-vs-siap-pakai": [
    "panduan-ukuran-meja-makan",
    "cara-memilih-kursi-makan",
    "furnitur-kayu-rumah-minimalis-modern"
  ],
  "cara-memilih-kursi-makan": [
    "panduan-ukuran-meja-makan",
    "furnitur-custom-vs-siap-pakai",
    "cara-merawat-furnitur-kayu-jati"
  ],
  "furnitur-kayu-rumah-minimalis-modern": [
    "mengenal-konsep-interior-japandi",
    "menata-ruang-tamu-kecil",
    "keunikan-serat-kayu-alami"
  ],
  "mengenal-konsep-interior-japandi": [
    "furnitur-kayu-rumah-minimalis-modern",
    "menata-ruang-tamu-kecil",
    "furnitur-custom-vs-siap-pakai"
  ],
  "menata-ruang-tamu-kecil": [
    "furnitur-kayu-rumah-minimalis-modern",
    "mengenal-konsep-interior-japandi",
    "panduan-ukuran-meja-makan"
  ],
  "cara-merawat-furnitur-kayu-jati": [
    "kesalahan-membersihkan-furnitur-kayu",
    "melindungi-furnitur-kayu-dari-kelembapan",
    "keunggulan-kayu-jati-untuk-furnitur"
  ],
  "kesalahan-membersihkan-furnitur-kayu": [
    "cara-merawat-furnitur-kayu-jati",
    "melindungi-furnitur-kayu-dari-kelembapan",
    "keunikan-serat-kayu-alami"
  ],
  "melindungi-furnitur-kayu-dari-kelembapan": [
    "cara-merawat-furnitur-kayu-jati",
    "kesalahan-membersihkan-furnitur-kayu",
    "keunggulan-kayu-jati-untuk-furnitur"
  ]
}

function DiningGuide({heading}) {
  if(heading==='## Contoh perencanaan ruang makan 3 × 4 meter') return <figure className="mx-auto max-w-xl rounded-lg border border-[#e3d8cc] bg-white p-4">
    <svg viewBox="0 0 400 390" role="img" aria-label="Denah ruang 4 kali 3 meter dengan meja 160 kali 85 sentimeter di tengah dan jarak bebas dari tepi meja" className="h-auto w-full">
      <rect x="40" y="50" width="320" height="240" rx="2" fill="#faf7f2" stroke="#9b8170" strokeWidth="2"/>
      <g fill="#d9c4ad" stroke="#8b6850">{[155,205].map(x=><g key={x}><rect x={x} y="101" width="40" height="29" rx="5"/><rect x={x} y="210" width="40" height="29" rx="5"/></g>)}<rect x="102" y="151" width="29" height="38" rx="5"/><rect x="269" y="151" width="29" height="38" rx="5"/></g>
      <rect x="136" y="136" width="128" height="68" rx="5" fill="#8b6042"/>
      <g fontSize="12" textAnchor="middle" fill="#4b3025"><text x="200" y="34">400 cm</text><text x="20" y="170" transform="rotate(-90 20 170)">300 cm</text><text x="200" y="166" fill="white">160 × 85 cm</text><text x="200" y="183" fill="white">Meja makan</text><text x="200" y="77">107,5 cm</text><text x="200" y="273">107,5 cm</text><text x="86" y="140">120 cm</text><text x="314" y="140">120 cm</text></g>
      <g stroke="#96382e" strokeDasharray="4 3" fill="none"><path d="M40 146H136 M264 146H360 M200 50V136 M200 204V290"/></g>
      <g fontSize="12" fill="#66564b" textAnchor="middle"><text x="200" y="322">Jarak bebas diukur dari tepi meja.</text><text x="200" y="342">Kursi bersifat ilustratif.</text></g>
    </svg><figcaption className="text-sm text-[#66564b]">Contoh denah proporsional ruang makan 3 × 4 m. Jarak efektif saat kursi digunakan akan lebih kecil.</figcaption></figure>;
  if(heading==='## 5. Pilih bentuk meja sesuai karakter ruangan') return <figure className="mx-auto max-w-xl rounded-lg border border-[#e3d8cc] bg-white p-4"><div className="grid grid-cols-2 gap-4">{[['Persegi panjang','Ruang memanjang','rect'],['Bundar','Susunan duduk menghadap tengah','circle'],['Persegi','Ruang berproporsi seimbang','square'],['Oval','Memanjang tanpa sudut tajam','oval']].map(([name,desc,shape])=><div key={name} className="rounded-md bg-[#faf7f2] p-3 text-center"><svg viewBox="0 0 140 90" role="img" aria-label={name} className="mx-auto w-full max-w-[140px]">{shape==='circle'?<circle cx="70" cy="45" r="34" fill="#a77a55"/>:shape==='oval'?<ellipse cx="70" cy="45" rx="55" ry="30" fill="#a77a55"/>:<rect x={shape==='square'?35:15} y={shape==='square'?10:18} width={shape==='square'?70:110} height={shape==='square'?70:54} rx="4" fill="#a77a55"/>}</svg><p className="font-semibold">{name}</p><p className="text-xs text-[#66564b]">{desc}</p></div>)}</div><figcaption className="mt-3 text-sm text-[#66564b]">Perbandingan bentuk meja makan, ilustrasi konseptual.</figcaption></figure>;
  return null;
}

function ArticleBlock({p}) {
  const inline = (t) => t.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/(?:artikel\/[a-z0-9-]+|katalog|custom)\))/g).map((v,i)=>{
    const m=v.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    return m?<a key={i} href={m[2]} className="text-[#96382e] underline underline-offset-2">{m[1]}</a>:v.startsWith('**')&&v.endsWith('**')?<strong key={i}>{v.slice(2,-2)}</strong>:v;
  });
  if(p.startsWith('### ')) return <h3 className="mt-5 font-serif text-xl font-semibold">{inline(p.slice(4))}</h3>;
  if(p.startsWith('## ')) return <h2 className="mt-7 font-serif text-2xl font-semibold">{inline(p.slice(3))}</h2>;
  const lines=p.split('\n');
  if(lines[0].startsWith('|') && lines.length>2){
    const cells=l=>l.trim().replace(/^\||\|$/g,'').split('|').map(v=>v.trim());
    return <div className="overflow-x-auto"><table className="w-full border-collapse text-sm"><thead><tr>{cells(lines[0]).map((v,i)=><th key={i} className="border border-[#e3d8cc] bg-[#f0e8dc] p-3 text-left">{inline(v)}</th>)}</tr></thead><tbody>{lines.slice(2).map((l,i)=><tr key={i}>{cells(l).map((v,j)=><td key={j} className="border border-[#e3d8cc] p-3 align-top">{inline(v)}</td>)}</tr>)}</tbody></table></div>;
  }
  if(lines.every(l=>/^[-*] /.test(l))) return <ul className="list-disc space-y-2 pl-6">{lines.map((l,i)=><li key={i}>{inline(l.slice(2))}</li>)}</ul>;
  if(lines.every(l=>/^\d+\. /.test(l))) return <ol className="list-decimal space-y-2 pl-6">{lines.map((l,i)=><li key={i}>{inline(l.replace(/^\d+\. /,''))}</li>)}</ol>;
  return <p>{inline(p)}</p>;
}

export async function generateMetadata({ params }) {
  const a = await getPublishedArticle(params.slug)
  if (!a) return { title: 'Artikel tidak ditemukan', robots: { index: false } }
  const url = '/artikel/' + encodeURIComponent(a.slug)
  return { title: a.title + ' | Akoor Wood', description: a.excerpt, alternates: { canonical: url }, openGraph: { type: 'article', title: a.title, description: a.excerpt, url, publishedTime: a.publishedAt, ...(a.image ? {images:[{url:a.image,alt:a.imageAlt || a.title}]} : {}) } }
}
export default async function ArticlePage({ params }) {
  const a = await getPublishedArticle(params.slug)
  if (!a) notFound()
  const all = (await getPublishedArticles()).filter(b=>b.slug!==a.slug)
  const preferred = (relatedSlugs[a.slug] || []).map(slug=>all.find(b=>b.slug===slug)).filter(Boolean)
  const related = [...preferred,...all.filter(b=>b.category===a.category&&!preferred.includes(b)),...all.filter(b=>b.category!==a.category&&!preferred.includes(b))].slice(0,3)
  const date = new Intl.DateTimeFormat('id-ID',{dateStyle:'long',timeZone:'Asia/Jakarta'}).format(new Date(a.publishedAt))
  const schema = {'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.excerpt,datePublished:a.publishedAt,image:a.image,author:{'@type':'Organization',name:'Akoor Wood'},publisher:{'@type':'Organization',name:'Akoor Wood'},mainEntityOfPage:'https://www.akoorwood.com/artikel/'+encodeURIComponent(a.slug)}
  const body = a.paragraphs.filter(p=>!p.startsWith('Catatan visual:'))
  return <main className="min-h-screen bg-[#faf7f2] text-[#4b3025]">
    <SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6 md:py-14">
      <a href="/artikel" className="text-sm text-[#96382e]">← Semua Artikel</a>
      <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-[#96382e]">{a.category}</p>
      <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight md:text-4xl">{a.title}</h1>
      <time dateTime={a.publishedAt} className="mt-3 block text-sm text-[#66564b]">{date}</time>
      <p className="mt-5 text-lg leading-relaxed text-[#66564b]">{a.excerpt}</p>
      {a.image && <img src={a.image} alt={a.imageAlt || a.title} className="mt-7 h-auto w-full rounded-lg object-contain"/>}
      <div className="mt-8 space-y-5 text-base leading-[1.85]">{body.map((p,i)=>{const files=illustrations[a.slug] || []; const file=i===Math.floor(body.length/3)?files[0]:i===Math.floor(body.length*2/3)?files[1]:null; const heading=p.startsWith('## '); return <div key={i} className="space-y-5"><ArticleBlock p={p}/>{a.slug==='panduan-ukuran-meja-makan' && <DiningGuide heading={p}/>}{file && <figure className="mx-auto max-w-xl py-3"><img src={imageBase+file+'.webp'} alt={file.replace(/^\d+-/,'').replace(/-/g,' ')} loading="lazy" className="w-full rounded-lg"/><figcaption className="mt-2 text-xs text-[#66564b]">Ilustrasi: {file.replace(/^\d+-/,'').replace(/-/g,' ')}</figcaption></figure>}</div>})}</div>
      <p className="mt-8 text-xs leading-relaxed text-[#66564b]">Catatan visual: gambar merupakan ilustrasi editorial, bukan dokumentasi produk asli Akoor Wood.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a href="/katalog" className="rounded-full border border-[#96382e] px-6 py-3 text-sm font-semibold text-[#96382e]">Jelajahi Katalog</a><a href="/custom" className="rounded-full px-6 py-3 text-sm font-semibold text-[#96382e]">Custom Studio →</a></div>
    </article>
    {related.length>0 && <section aria-labelledby="related-title" className="mx-auto max-w-5xl border-t border-[#e3d8cc] px-5 py-10 sm:px-6 md:py-14"><h2 id="related-title" className="font-serif text-2xl font-semibold">Baca Juga</h2><div className="mt-6 grid gap-6 sm:grid-cols-3">{related.map(b=><a key={b.slug} href={'/artikel/'+encodeURIComponent(b.slug)} className="block group">{b.image&&<img src={b.image} alt={b.imageAlt||b.title} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover"/>}<p className="mt-3 text-xs text-[#96382e]">{b.category}</p><h3 className="mt-2 font-semibold leading-snug group-hover:underline">{b.title}</h3></a>)}</div></section>}
    <footer className="border-t border-[#e3d8cc] px-6 py-8 text-center text-sm text-[#66564b]"><p className="font-semibold tracking-wider text-[#4b3025]">AKOOR WOOD</p><p className="mt-2">Dari Kayu Menjadi Cerita</p><a href="/#contact" className="mt-4 inline-block text-[#96382e]">Hubungi Kami →</a><p className="mt-5 text-xs">© 2026 Akoor Wood</p></footer>
  </main>
}
