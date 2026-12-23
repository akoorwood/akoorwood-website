import ResponsiveImage from '../../../components/responsive-image'
import { displayHeading } from '../../../lib/display-heading'
import Link from 'next/link'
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

const contextualImages = {
'keunggulan-kayu-jati-untuk-furnitur': [['3. Menampilkan keindahan serat alami','serat-jati'],['Memilih furnitur jati dengan lebih bijak','sambungan-jati']],
'perbedaan-kayu-jati-dan-mahoni': [['1. Perbedaan warna dan karakter serat','002-ilustrasi-sampel-kayu'],['5. Pilihan finishing','002-ilustrasi-serat']],
'keunikan-serat-kayu-alami': [['Mengenal beberapa karakter visual kayu','003-variasi-serat'],['Mengapa warna furnitur dapat berbeda dari foto katalog?','003-variasi-warna-kayu']],
'panduan-ukuran-meja-makan': [['5. Pilih bentuk meja sesuai karakter ruangan','004-meja-makan-bulat'],['7. Periksa posisi kaki dan konstruksi meja','004-meja-makan-kaki-silang']],
'furnitur-custom-vs-siap-pakai': [['2. Kebebasan menentukan desain','005-inspirasi-desain-meja'],['4. Pilihan material dan finishing','005-pilihan-warna-finishing']],
'cara-memilih-kursi-makan': [['3. Perhatikan bentuk sandaran','006-detail-sandaran-dan-lengan'],['6. Periksa sambungan dan konstruksi','006-konstruksi-kursi'],['8. Pertimbangkan jenis dudukan','006-kursi-dudukan-anyaman']],
'furnitur-kayu-rumah-minimalis-modern': [['Menemukan harmoni warna dan material','007-interior-kayu-alami'],['Kamar tidur yang lebih tenang','007-kamar-tidur-kayu']],
'mengenal-konsep-interior-japandi': [['Memilih warna tanpa terjebak dalam nuansa beige','008-interior-netral'],['Menerapkan Japandi pada hunian','008-ruang-makan-japandi']],
'menata-ruang-tamu-kecil': [['4. Sesuaikan bentuk meja kopi','009-meja-penyimpanan'],['5. Manfaatkan furnitur multifungsi','009-bangku-penyimpanan']],
'cara-merawat-furnitur-kayu-jati': [['1. Bersihkan debu dengan lembut','010-perawatan-permukaan'],['5. Sesuaikan perawatan dengan jenis finishing','010-ilustrasi-pelapisan']],
'kesalahan-membersihkan-furnitur-kayu': [['2. Menggunakan cairan pembersih serbaguna','011-bahan-pembersih-perlu-dihindari'],['8. Menyemprotkan cairan langsung ke furnitur','011-membersihkan-permukaan']],
'melindungi-furnitur-kayu-dari-kelembapan': [['3. Sesuaikan ventilasi dengan kondisi cuaca','012-jendela-saat-hujan'],['6. Lindungi furnitur dari kontak langsung dengan air','012-ilustrasi-tetes-air']]
};
function EducationalGuide({slug,heading}) {
 const h=heading.replace(/^## /,'');
 const wrap=(children,caption)=><figure className="mx-auto max-w-xl rounded-lg border border-[#e4e8e6] bg-white p-4">{children}<figcaption className="mt-3 text-sm text-[#596761]">{caption}</figcaption></figure>;
 const svg=(children,label)=><svg viewBox="0 0 360 220" role="img" aria-label={label} className="article-diagram h-auto w-full">{children}</svg>;
 const cards=(items)=> <div className="grid gap-3 sm:grid-cols-2">{items.map(([title,desc])=><div key={title} className="rounded-md bg-[#fdfdfc] p-4"><p className="font-semibold">{title}</p><p className="text-sm">{desc}</p></div>)}</div>;
 if(slug==='menata-ruang-tamu-kecil'&&h==='1. Mulailah dengan mengukur ruangan') return wrap(svg(<><rect x="65" y="35" width="230" height="150" fill="#faf7f2" stroke="#8b6850" strokeWidth="3"/><path d="M65 22H295 M50 35V185" stroke="#96382e" strokeWidth="2"/><path d="M65 17V27 M295 17V27 M45 35H55 M45 185H55" stroke="#96382e" strokeWidth="2"/><g fill="#4b3025" fontSize="13" textAnchor="middle"><text x="180" y="16">Panjang ruang</text><text x="36" y="110" transform="rotate(-90 36 110)">Lebar ruang</text><text x="180" y="108">Ukur area yang dapat digunakan</text><text x="180" y="130">Perhatikan pintu dan jendela</text></g></>,'Cara mengukur ruang tamu'),'Ukur panjang, lebar dan posisi bukaan sebelum memilih furnitur.');
 if(slug==='menata-ruang-tamu-kecil'&&h==='7. Maksimalkan pencahayaan') return wrap(svg(<><rect x="25" y="25" width="310" height="170" fill="#faf7f2" stroke="#8b6850"/><rect x="42" y="42" width="95" height="105" fill="#dce9eb" stroke="#8b6850" strokeWidth="3"/><path d="M89 42V147 M42 94H137" stroke="#8b6850" strokeWidth="2"/><path d="M42 40Q65 90 48 150 M137 40Q114 90 131 150" stroke="#e0c9a9" strokeWidth="12" fill="none"/><path d="M140 65L310 115L310 190L140 135Z" fill="#eacb80" opacity=".35"/><rect x="190" y="137" width="105" height="38" rx="8" fill="#a77a55"/><text x="190" y="212" textAnchor="middle" fontSize="12" fill="#4b3025">Jaga jalur masuk cahaya tetap terbuka</text></>,'Pencahayaan alami melalui jendela dan tirai'),'Ilustrasi konseptual pemanfaatan cahaya alami dengan tirai ringan.');
 if(slug==='menata-ruang-tamu-kecil'&&h==='Contoh penataan ruang tamu berukuran 3 × 4 meter') return wrap(svg(<><rect x="40" y="25" width="280" height="175" fill="#faf7f2" stroke="#8b6850" strokeWidth="3"/><path d="M120 25H235" stroke="#91b6bd" strokeWidth="7"/><rect x="95" y="39" width="165" height="45" rx="8" fill="#d4bda5"/><path d="M177 42V81" stroke="#9b8170"/><rect x="143" y="104" width="76" height="37" rx="18" fill="#a77a55"/><rect x="54" y="95" width="45" height="47" rx="8" fill="#d4bda5"/><rect x="275" y="55" width="32" height="90" rx="3" fill="#a77a55"/><path d="M230 200H285" stroke="#faf7f2" strokeWidth="6"/><path d="M285 200V145 M285 145A55 55 0 0 0 230 200" fill="none" stroke="#9b8170" strokeDasharray="3 3"/><path d="M254 186V157H115" stroke="#526f62" strokeWidth="3" strokeDasharray="5 4" fill="none"/><g fontSize="11" fill="#4b3025" textAnchor="middle"><text x="180" y="18">4 m</text><text x="26" y="115" transform="rotate(-90 26 115)">3 m</text><text x="177" y="65">Sofa 2 dudukan</text><text x="181" y="126" fill="white">Meja kopi</text><text x="76" y="122">Kursi</text><text x="291" y="100" transform="rotate(-90 291 100)" fill="white">Kabinet</text><text x="175" y="174">Jalur berjalan</text></g></>,'Contoh konseptual denah ruang tamu 3 kali 4 meter'),'Denah konseptual, bukan gambar arsitektur berskala teknis. Posisi pintu, jendela dan ukuran furnitur perlu disesuaikan.');
 if(slug==='keunggulan-kayu-jati-untuk-furnitur'&&h==='Memahami perbedaan kayu teras dan kayu gubal') return wrap(svg(<><circle cx="115" cy="110" r="88" fill="#d7bc91" stroke="#79543a" strokeWidth="5"/><circle cx="115" cy="110" r="61" fill="#93603d"/>{[20,35,48].map(n=><circle key={n} cx="115" cy="110" r={n} fill="none" stroke="#bd8b60"/>)}<g stroke="#4b3025" fill="none"><path d="M150 100H240"/><path d="M187 145H240"/></g><g fill="#4b3025" fontSize="13"><text x="245" y="104">Kayu teras</text><text x="245" y="149">Kayu gubal</text></g></>,'Penampang kayu teras dan gubal'),'Penampang konseptual; proporsi dan warna aktual dapat berbeda.');
 if(slug==='keunikan-serat-kayu-alami'&&h==='Arah pemotongan memengaruhi tampilan kayu') return wrap(svg(<><circle cx="105" cy="100" r="76" fill="#e0c19c"/>{[20,38,56,74].map(n=><circle key={n} cx="105" cy="100" r={n} fill="none" stroke="#a77a55"/>)}<path d="M29 100H181" stroke="#96382e" strokeWidth="4"/><path d="M48 150H162" stroke="#526f62" strokeWidth="4"/><g fontSize="13" fill="#4b3025"><text x="195" y="95">Radial</text><text x="195" y="150">Tangensial</text><text x="30" y="200">Penampang batang (konseptual)</text></g></>,'Arah potong radial dan tangensial'),'Arah pemotongan memengaruhi pola visual; bukan gambar kerja penggergajian.');
 if(slug==='furnitur-custom-vs-siap-pakai'&&h==='Contoh memilih furnitur berdasarkan kebutuhan') return wrap(svg(<>{[0,1].map(i=><g key={i} transform={'translate(0 '+(i*95)+')'}><rect x="35" y="30" width="247.5" height="40" fill="#eee3d5" stroke="#8b6850"/><rect x={i?42.5:35} y="35" width={i?232.5:270} height="30" fill={i?'#a77a55':'#b85c4e'}/><text x="160" y="24" textAnchor="middle" fontSize="12" fill="#4b3025">Ruang 165 cm</text><text x="160" y="55" textAnchor="middle" fontSize="12" fill="white">{i?'Custom 155 cm':'Standar 180 cm'}</text><text x="160" y="85" textAnchor="middle" fontSize="12" fill="#4b3025">{i?'Sisa 10 cm total':'Melebihi ruang 15 cm'}</text></g>)}</>,'Perbandingan kabinet standar dan custom'),'Simulasi lebar kabinet; kedalaman dan akses pemasangan tetap perlu diperiksa.');
 if(slug==='cara-memilih-kursi-makan'&&h==='4. Sesuaikan kursi dengan meja makan') return wrap(svg(<><g fill="none" stroke="#8b6042" strokeWidth="7" strokeLinecap="round"><path d="M40 50V140H120V195 M40 140V195 M150 85H320 M165 85V195 M305 85V195"/></g><g stroke="#96382e" strokeDasharray="3 3"><path d="M25 140V195 M40 155H120 M135 85V140 M330 85V195"/></g><g fontSize="12" fill="#4b3025"><text x="8" y="210">43–48 cm</text><text x="60" y="174">40–45 cm</text><text x="140" y="118">25–30 cm</text><text x="240" y="210">72–76 cm</text></g></>,'Dimensi kursi dan meja makan'),'Perkiraan awal dimensi, bukan standar ergonomi universal. Diagram tidak berskala.');
 if(slug==='cara-memilih-kursi-makan'&&h==='8. Pertimbangkan jenis dudukan') return wrap(cards([['Kayu solid','Kontur dan dimensi menentukan kenyamanan.'],['Upholstery','Perhatikan bantalan dan pelapis.'],['Anyaman','Perhatikan material, tegangan dan pemasangan.']]),'Perbandingan karakter dudukan, bukan penilaian kualitas produk.');
 if(slug==='kesalahan-membersihkan-furnitur-kayu'&&h==='Membersihkan furnitur tidak harus rumit') return wrap(cards([['Lakukan','Gunakan kain lembut dan metode sesuai finishing.'],['Hindari','Cairan berlebihan, bahan abrasif dan semprotan langsung.']]),'Panduan ringkas pembersihan; ikuti petunjuk perawatan produk.');
 if(slug==='melindungi-furnitur-kayu-dari-kelembapan'&&h==='Memahami hubungan kayu dan kelembapan') return wrap(svg(<>{[0,1].map(i=><g key={i} transform={'translate('+(i*175)+' 0)'}><rect x={i?20:35} y="60" width={i?140:110} height="75" rx="3" fill="#b98c63"/>{[75,95,115].map(y=><path key={y} d={'M'+(i?25:40)+' '+y+' Q90 '+(y-10)+' '+(i?155:140)+' '+y} fill="none" stroke="#805437"/>)}<text x="90" y="160" textAnchor="middle" fontSize="13" fill="#4b3025">{i?'Menyerap kelembapan':'Kondisi lebih kering'}</text></g>)}</>,'Perubahan dimensi kayu secara konseptual'),'Perubahan dimensi bergantung pada arah serat, jenis kayu dan kadar air. Ilustrasi tidak berskala.');
 return null;
}

function DiningGuide({heading}) {
  if(heading==='## Contoh perencanaan ruang makan 3 × 4 meter') return <figure className="mx-auto max-w-xl rounded-lg border border-[#e4e8e6] bg-white p-4">
    <svg viewBox="0 0 400 390" role="img" aria-label="Denah ruang 4 kali 3 meter dengan meja 160 kali 85 sentimeter di tengah dan jarak bebas dari tepi meja" className="article-diagram h-auto w-full">
      <rect x="40" y="50" width="320" height="240" rx="2" fill="#faf7f2" stroke="#9b8170" strokeWidth="2"/>
      <g fill="#d9c4ad" stroke="#8b6850">{[155,205].map(x=><g key={x}><rect x={x} y="101" width="40" height="29" rx="5"/><rect x={x} y="210" width="40" height="29" rx="5"/></g>)}<rect x="102" y="151" width="29" height="38" rx="5"/><rect x="269" y="151" width="29" height="38" rx="5"/></g>
      <rect x="136" y="136" width="128" height="68" rx="5" fill="#8b6042"/>
      <g fontSize="12" textAnchor="middle" fill="#4b3025"><text x="200" y="34">400 cm</text><text x="20" y="170" transform="rotate(-90 20 170)">300 cm</text><text x="200" y="166" fill="white">160 × 85 cm</text><text x="200" y="183" fill="white">Meja makan</text><text x="200" y="77">107,5 cm</text><text x="200" y="273">107,5 cm</text><text x="86" y="140">120 cm</text><text x="314" y="140">120 cm</text></g>
      <g stroke="#96382e" strokeDasharray="4 3" fill="none"><path d="M40 146H136 M264 146H360 M200 50V136 M200 204V290"/></g>
      <g fontSize="12" fill="#66564b" textAnchor="middle"><text x="200" y="322">Jarak bebas diukur dari tepi meja.</text><text x="200" y="342">Kursi bersifat ilustratif.</text></g>
    </svg><figcaption className="text-sm text-[#596761]">Contoh denah proporsional ruang makan 3 × 4 m. Jarak efektif saat kursi digunakan akan lebih kecil.</figcaption></figure>;
  if(heading==='## 5. Pilih bentuk meja sesuai karakter ruangan') return <figure className="mx-auto max-w-xl rounded-lg border border-[#e4e8e6] bg-white p-4"><div className="grid grid-cols-2 gap-4">{[['Persegi panjang','Ruang memanjang','rect'],['Bundar','Susunan duduk menghadap tengah','circle'],['Persegi','Ruang berproporsi seimbang','square'],['Oval','Memanjang tanpa sudut tajam','oval']].map(([name,desc,shape])=><div key={name} className="rounded-md bg-[#fdfdfc] p-3 text-center"><svg viewBox="0 0 140 90" role="img" aria-label={name} className="mx-auto w-full max-w-[140px]">{shape==='circle'?<circle cx="70" cy="45" r="34" fill="#a77a55"/>:shape==='oval'?<ellipse cx="70" cy="45" rx="55" ry="30" fill="#a77a55"/>:<rect x={shape==='square'?35:15} y={shape==='square'?10:18} width={shape==='square'?70:110} height={shape==='square'?70:54} rx="4" fill="#a77a55"/>}</svg><p className="font-semibold">{name}</p><p className="text-xs text-[#596761]">{desc}</p></div>)}</div><figcaption className="mt-3 text-sm text-[#596761]">Perbandingan bentuk meja makan, ilustrasi konseptual.</figcaption></figure>;
  return null;
}

function ArticleBlock({p}) {
  const inline = (t) => t.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(\/(?:artikel\/[a-z0-9-]+|katalog|custom)\))/g).map((v,i)=>{
    const m=v.match(/^\[([^\]]+)\]\((\/[^)]+)\)$/);
    return m?<a key={i} href={m[2]} className="text-[#a33b32] underline underline-offset-2">{m[1]}</a>:v.startsWith('**')&&v.endsWith('**')?<strong key={i}>{v.slice(2,-2)}</strong>:v;
  });
  if(p.startsWith('### ')) return <h3 className="mt-5 font-serif text-xl font-semibold">{inline(displayHeading(p.slice(4)))}</h3>;
  if(p.startsWith('## ')) return <h2 className="mt-7 font-serif text-2xl font-semibold">{inline(displayHeading(p.slice(3)))}</h2>;
  const lines=p.split('\n');
  if(lines[0].startsWith('|') && lines.length>2){
    const cells=l=>l.trim().replace(/^\||\|$/g,'').split('|').map(v=>v.trim());
    return <div className="overflow-x-auto"><table className="w-full border-collapse text-sm"><thead><tr>{cells(lines[0]).map((v,i)=><th key={i} className="border border-[#e4e8e6] bg-[#eaf1f3] p-3 text-left">{inline(v)}</th>)}</tr></thead><tbody>{lines.slice(2).map((l,i)=><tr key={i}>{cells(l).map((v,j)=><td key={j} className="border border-[#e4e8e6] p-3 align-top">{inline(v)}</td>)}</tr>)}</tbody></table></div>;
  }
  if(lines.every(l=>/^[-*] /.test(l))) return <ul className="list-disc space-y-2 pl-6">{lines.map((l,i)=><li key={i}>{inline(l.slice(2))}</li>)}</ul>;
  if(lines.every(l=>/^\d+\. /.test(l))) return <ol className="list-decimal space-y-2 pl-6">{lines.map((l,i)=><li key={i}>{inline(l.replace(/^\d+\. /,''))}</li>)}</ol>;
  return <p>{inline(p)}</p>;
}

export async function generateMetadata({ params }) {
  const a = await getPublishedArticle(params.slug)
  if (!a) return { title: 'Artikel tidak ditemukan', robots: { index: false } }
  const url = '/artikel/' + encodeURIComponent(a.slug)
  return { title: a.title, description: a.excerpt, alternates: { canonical: url }, openGraph: { type: 'article', title: a.title, description: a.excerpt, url, publishedTime: a.publishedAt, ...(a.image ? {images:[{url:a.image,alt:a.imageAlt || a.title}]} : {}) }, twitter: {card:'summary_large_image',title:a.title,description:a.excerpt,...(a.image?{images:[a.image]}:{})} }
}
export default async function ArticlePage({ params }) {
  const a = await getPublishedArticle(params.slug)
  if (!a) notFound()
  const all = (await getPublishedArticles()).filter(b=>b.slug!==a.slug)
  const preferred = (relatedSlugs[a.slug] || []).map(slug=>all.find(b=>b.slug===slug)).filter(Boolean)
  const related = [...preferred,...all.filter(b=>b.category===a.category&&!preferred.includes(b)),...all.filter(b=>b.category!==a.category&&!preferred.includes(b))].slice(0,4)
  const date = new Intl.DateTimeFormat('id-ID',{dateStyle:'long',timeZone:'Asia/Jakarta'}).format(new Date(a.publishedAt))
  const schema = {'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.excerpt,datePublished:a.publishedAt,image:a.image,author:{'@type':'Organization',name:'Akoor Wood',url:'https://www.akoorwood.com/'},publisher:{'@type':'Organization',name:'Akoor Wood'},mainEntityOfPage:'https://www.akoorwood.com/artikel/'+encodeURIComponent(a.slug)}
  const body = a.paragraphs.filter(p=>!p.startsWith('Catatan visual:'))
  return <main className="min-h-screen bg-[#fdfdfc] text-[#27332f]">
    <SiteHeader />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['Beranda','/'],['Artikel & Panduan','/artikel'],[a.title,'/artikel/'+encodeURIComponent(a.slug)]].map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:'https://www.akoorwood.com'+path}))}).replace(/</g,'\\u003c')}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <article className="mx-auto max-w-3xl px-5 py-10 sm:px-6 md:py-14">
      <Link prefetch={false} href="/artikel" className="text-sm text-[#a33b32]">← Semua Artikel</Link>
      <p className="mt-7 text-xs font-semibold uppercase tracking-wider text-[#a33b32]">{a.category}</p>
      <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight md:text-4xl">{a.title}</h1>
      <time dateTime={a.publishedAt} className="mt-3 block text-sm text-[#596761]">{date}</time>
      <p className="mt-5 text-lg leading-relaxed text-[#596761]">{a.excerpt}</p>
      {a.image && <ResponsiveImage sizes="(min-width: 768px) 720px, calc(100vw - 40px)" src={a.displayImage || a.image} alt={a.imageAlt || a.title} fetchPriority="high" decoding="async" className="mt-7 h-auto w-full rounded-lg object-contain"/>}
      <div className="mt-8 space-y-5 text-base leading-[1.85]">{body.map((p,i)=>{const files=illustrations[a.slug] || []; const file=(contextualImages[a.slug] || []).find(([heading])=>p==='## '+heading)?.[1] || null; const heading=p.startsWith('## '); return <div key={i} className="space-y-5"><ArticleBlock p={p}/><EducationalGuide slug={a.slug} heading={p}/>{a.slug==='panduan-ukuran-meja-makan' && <DiningGuide heading={p}/>}{file && <figure className="mx-auto max-w-xl py-3"><ResponsiveImage sizes="(min-width: 768px) 576px, calc(100vw - 40px)" src={file === 'serat-jati' ? '/v3-article-serat-jati.webp' : file === 'sambungan-jati' ? '/v3-article-sambungan-jati.webp' : file === '006-konstruksi-kursi' ? '/v3-article-konstruksi-kursi.webp' : file === '006-kursi-dudukan-anyaman' ? '/v3-article-dudukan-anyaman.webp' : imageBase+file+'.webp'} alt={file.replace(/^\d+-/,'').replace(/-/g,' ')} loading="lazy" className="w-full rounded-lg"/><figcaption className="mt-2 text-xs text-[#596761]">Ilustrasi: {file.replace(/^\d+-/,'').replace(/-/g,' ')}</figcaption></figure>}</div>})}</div>
      <p className="mt-8 text-xs leading-relaxed text-[#596761]">Catatan visual: gambar merupakan ilustrasi editorial, bukan dokumentasi produk asli Akoor Wood.</p>
      <div className="mt-8 flex flex-wrap gap-3"><a href={a.slug==='cara-memilih-kursi-makan'?'/katalog/kursi-makan':a.slug==='panduan-ukuran-meja-makan'?'/katalog/meja':'/katalog'} className="rounded-full border border-[#a33b32] px-6 py-3 text-sm font-semibold text-[#a33b32]">Jelajahi Katalog</a><Link prefetch={false} href="/custom" className="rounded-full px-6 py-3 text-sm font-semibold text-[#a33b32]">Custom Studio →</Link></div>
    </article>
    {related.length>0 && <section aria-labelledby="related-title" className="mx-auto max-w-5xl border-t border-[#e4e8e6] px-5 py-10 sm:px-6 md:py-14"><h2 id="related-title" className="font-serif text-2xl font-semibold">Baca Juga</h2><div className="mt-6 grid gap-6 sm:grid-cols-3 lg:grid-cols-4">{related.map(b=><Link prefetch={false} key={b.slug} href={'/artikel/'+encodeURIComponent(b.slug)} className="block group">{b.image&&<ResponsiveImage sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, calc(100vw - 32px)" src={b.displayImage || b.image} alt={b.imageAlt||b.title} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover"/>}<p className="mt-3 text-xs text-[#a33b32]">{b.category}</p><h3 className="mt-2 font-semibold leading-snug group-hover:underline">{b.title}</h3></Link>)}</div></section>}
    <footer className="border-t border-[#e4e8e6] px-6 py-8 text-center text-sm text-[#596761]"><p className="font-semibold tracking-wider text-[#27332f]">AKOOR WOOD</p><p className="mt-2">Dari Kayu Menjadi Cerita</p><a href="/#contact" className="mt-4 inline-block text-[#a33b32]">Hubungi Kami →</a><p className="mt-5 text-xs">© 2026 Akoor Wood</p></footer>
  </main>
}
