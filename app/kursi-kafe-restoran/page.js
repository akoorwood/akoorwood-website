import ProductLanding from '../../components/product-landing'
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
  "customText": "Butuh penyesuaian desain atau kombinasi model? Diskusikan spesifikasi, jumlah unit dan target pengerjaan sebelum menyepakati pesanan.",
  "cta": "Minta Penawaran Proyek",
  "message": "Halo Akoor Wood, saya ingin meminta penawaran kursi kafe/restoran.\nNama usaha:\nLokasi:\nModel/jumlah unit:\nTarget kebutuhan:",
  "faq": [
    [
      "Apakah melayani pesanan banyak unit?",
      "Sampaikan jumlah dan model untuk konfirmasi kapasitas, harga dan jadwal produksi."
    ],
    [
      "Apakah bisa mengikuti desain interior usaha?",
      "Referensi desain, ukuran, finishing dan jok dapat didiskusikan sebelum pemesanan."
    ],
    [
      "Apakah ada harga proyek?",
      "Penawaran dihitung berdasarkan spesifikasi, jumlah dan kebutuhan pesanan; hubungi admin untuk rincian."
    ],
    [
      "Berapa lama pengerjaan?",
      "Jadwal dikonfirmasi setelah spesifikasi, jumlah dan kapasitas produksi diketahui."
    ]
  ]
}
export const metadata={title:{absolute:d.title},description:d.description,alternates:{canonical:'/'+d.slug},openGraph:{title:d.title,description:d.description,url:'/'+d.slug,type:'website'},twitter:{card:'summary',title:d.title,description:d.description}}
export default function Page(){return <ProductLanding d={d}/>}
