import CafeEditorial from '../../components/cafe-editorial'
const d={
  "slug": "kursi-kafe-restoran",
  "title": "Kursi Kafe dan Restoran Minimalis Kayu Jati - Furniture Jepara",
  "description": "Akoor Wood menawarkan kursi kafe dan restoran kayu jati dengan beragam pilihan desain, finishing, dan kain jok. Melayani pesanan custom dan pengadaan banyak unit.",
  "eyebrow": "KOLEKSI KURSI KAFE & RESTORAN",
  "headline": "Setiap kursi membawa karakter usaha Anda.",
  "intro": "Bangun suasana yang ingin dikunjungi kembali. Pilih kursi kayu jati untuk kafe dan restoran, dengan desain dan penyesuaian yang mengikuti konsep ruang serta kebutuhan proyek.",
  "hero": "AW-014",
  "feature": "AW-002",
  "collection": "Pilih model. Bangun identitas ruang.",
  "collectionIntro": "Eksplorasi kursi makan dan kursi bar sebagai titik awal pengadaan. Harga katalog adalah harga satuan referensi; penawaran proyek dikonfirmasi berdasarkan kebutuhan.",
  "story": "Ruang yang menarik harus tetap bekerja dengan baik.",
  "storyText": "Pertimbangkan jarak antarmeja, akses pelayanan, kenyamanan pengunjung dan cara membersihkan furnitur. Kami dapat mendiskusikan pilihan model sesuai denah dan konsep usaha Anda.",
  "points": [
    [
      "Konsep & tata ruang",
      "Sampaikan denah, gaya interior dan kapasitas tempat duduk."
    ],
    [
      "Material & finishing",
      "Diskusikan pilihan kayu, warna dan pelapis sesuai kebutuhan penggunaan."
    ],
    [
      "Jumlah & jadwal",
      "Sampaikan jumlah unit, lokasi dan target pembukaan untuk pembahasan penawaran."
    ]
  ],
  "custom": "Satu konsep, banyak tempat duduk.",
  "customText": "Ekspresikan karakter usaha Anda melalui furnitur yang dirancang sesuai selera. Pilih model, ukuran, warna finishing, dan kain jok untuk menciptakan suasana interior yang khas dan berkesan.",
  "cta": "Minta Penawaran Proyek",
  "message": "Halo Akoor Wood, saya ingin meminta penawaran kursi kafe/restoran.\nNama usaha:\nLokasi:\nModel/jumlah unit:\nTarget kebutuhan:",
  "faq": [
    [
      "Apakah melayani pesanan banyak unit?",
      "Ya, tentu saja. Kami siap melayani produksi furnitur dalam jumlah banyak sesuai kebutuhan kafe, restoran, maupun proyek komersial Anda. Dapatkan penawaran harga terbaik dengan perencanaan jadwal produksi yang fleksibel sesuai kapasitas dan target pembukaan usaha Anda."
    ],
    [
      "Apakah bisa mengikuti desain interior usaha?",
      "Tentu bisa. Kami memahami bahwa setiap usaha memiliki konsep dan karakter interior yang berbeda. Anda dapat mendiskusikan model furnitur, ukuran, warna finishing, hingga pilihan kain jok agar selaras dengan konsep ruang dan identitas bisnis Anda."
    ],
    [
      "Apakah ada harga khusus untuk pesanan proyek?",
      "Ya, kami menyediakan penawaran harga khusus untuk pemesanan proyek dan pembelian dalam jumlah banyak. Penawaran disesuaikan dengan model, spesifikasi, material, dan jumlah unit yang dibutuhkan. Konsultasikan kebutuhan serta anggaran Anda bersama kami untuk mendapatkan pilihan terbaik."
    ],
    [
      "Berapa lama proses pengerjaan?",
      "Waktu pengerjaan menyesuaikan jumlah pesanan, tingkat kerumitan desain, dan spesifikasi furnitur yang Anda pilih. Kami akan mendiskusikan estimasi waktu produksi sejak awal agar Anda dapat merencanakan kebutuhan furnitur sesuai jadwal renovasi atau pembukaan usaha."
    ]
  ]
}
export const metadata={title:{absolute:d.title},description:d.description,alternates:{canonical:'/'+d.slug},openGraph:{title:d.title,description:d.description,url:'/'+d.slug,type:'website'},twitter:{card:'summary',title:d.title,description:d.description}}
export default function Page(){return <CafeEditorial d={d}/>}
