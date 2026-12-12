import DiningEditorial from '../../components/dining-editorial'
const d={
  "slug": "kursi-makan-minimalis",
  "title": "Kursi Makan Minimalis Kayu Jati Jepara",
  "description": "Temukan kursi makan kayu jati dengan pilihan model, harga, finishing dan jok. Pesan kursi makan untuk hunian Anda langsung dari Akoor Wood.",
  "eyebrow": "KOLEKSI KURSI MAKAN",
  "headline": "Kenyamanan yang membuat Anda ingin duduk lebih lama.",
  "intro": "Dari sarapan singkat hingga percakapan panjang setelah makan malam. Temukan kursi kayu jati yang serasi dengan rumah dan kebiasaan Anda.",
  "hero": "AW-008",
  "feature": "AW-007",
  "collection": "Temukan karakter ruang makan Anda.",
  "collectionIntro": "Pilih sandaran lengkung, dudukan berlapis jok atau kayu tanpa jok. Bandingkan model dan harga sebelum menentukan pilihan.",
  "story": "Nyaman bukan hanya soal bantalan.",
  "storyText": "Perhatikan tinggi dudukan, lebar kursi dan ruang untuk bergerak di sekitar meja. Sandaran yang sesuai dengan tubuh dan posisi duduk membuat perbedaan dalam penggunaan sehari-hari.",
  "points": [
    [
      "Dengan jok",
      "Untuk Anda yang menyukai dudukan berlapis kain atau Oscar."
    ],
    [
      "Tanpa jok",
      "Karakter kayu tampil lebih utuh, dengan permukaan yang mudah dijangkau saat dibersihkan."
    ],
    [
      "Sesuaikan dengan meja",
      "Periksa tinggi dudukan dan ruang bebas di bawah meja sebelum memesan."
    ]
  ],
  "custom": "Warna yang terasa seperti rumah Anda.",
  "customText": "Diskusikan finishing kayu dan pilihan jok agar kursi menyatu dengan meja serta interior yang sudah Anda miliki.",
  "cta": "Konsultasi Kursi Makan",
  "message": "Halo Akoor Wood, saya ingin berkonsultasi mengenai kursi makan untuk rumah.",
  "faq": [
    [
      "Apakah bisa membeli satuan?",
      "Sampaikan model dan jumlah yang Anda inginkan kepada admin untuk konfirmasi pemesanan."
    ],
    [
      "Bisakah warna kayu dan jok disesuaikan?",
      "Pilihan finishing dan jok dapat didiskusikan melalui Custom Studio."
    ],
    [
      "Bagaimana memilih ukuran kursi?",
      "Periksa dimensi pada detail produk dan ukur meja serta ruang di sekelilingnya."
    ],
    [
      "Bagaimana biaya pengiriman?",
      "Sampaikan lokasi dan jumlah pesanan agar admin dapat menginformasikan biaya serta estimasi pengiriman."
    ]
  ]
}
export const metadata={title:d.title,description:d.description,alternates:{canonical:'/'+d.slug},openGraph:{title:d.title,description:d.description,url:'/'+d.slug,type:'website'},twitter:{card:'summary',title:d.title,description:d.description}}
export default function Page(){return <DiningEditorial d={d}/>}
