import { products } from './products'
export const categorySlug = c => c.toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
export const categories = [...new Set(products.map(p=>p.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'id'))
export const categoryUrl = c => c ? '/katalog/'+categorySlug(c) : '/katalog'
export const catalogSeo = {
 title:'Jual Furniture Minimalis Jepara untuk Rumah, Cafe, Hotel & Resto',
 heading:'Jual Furniture Minimalis Jepara',
 subtitle:'Pilihan Furniture untuk Rumah, Cafe, Hotel & Restoran',
 description:'Temukan koleksi furniture minimalis kayu jati dari Akoor Wood Jepara. Lihat pilihan kursi, meja, harga dan custom untuk rumah, cafe, hotel serta restoran.',
 intro:'Jelajahi koleksi furniture kayu jati Akoor Wood. Lihat foto produk, harga dan pilihan custom untuk melengkapi konsep ruangan Anda.',
 sections:[
 ['Furniture Jepara untuk hunian dan tempat usaha','Memilih furniture bukan hanya soal mengisi ruangan. Bentuk kursi, warna kayu dan perpaduan material ikut menentukan suasana yang ingin Anda hadirkan. Koleksi Akoor Wood dapat menjadi titik awal untuk menata ruang makan keluarga, sudut santai, area cafe atau restoran, serta ruang duduk hotel. Sesuaikan pilihan dengan tata ruang dan kebutuhan penggunaan sehari-hari.'],
 ['Memilih mebel minimalis sesuai konsep interior','Untuk ruang makan, pertimbangkan keserasian kursi dengan meja serta ruang gerak di sekitarnya. Kursi bar dapat melengkapi meja tinggi atau area dapur, sementara kursi santai dan meja tamu membantu membangun sudut yang lebih akrab. Foto dan spesifikasi pada setiap halaman produk memudahkan Anda membandingkan pilihan sebelum memesan.'],
 ['Karakter kayu jati dan pilihan custom','Warna dan serat kayu memberi karakter tersendiri pada furniture. Anda dapat mendiskusikan pilihan finishing kayu, mulai dari nuansa natural hingga warna yang lebih gelap. Untuk produk dengan jok, pilihan kain dan warna juga dapat disesuaikan. Jika Anda sedang menyiapkan interior usaha, sampaikan konsep ruangan dan kebutuhan penggunaan kepada kami agar pilihan produk dapat dipertimbangkan bersama.'],
 ['Cara memesan furniture Akoor Wood','Pilih kategori atau cari nama produk pada katalog ini. Buka halaman detail untuk melihat foto, harga satuan dan spesifikasi. Tambahkan produk yang diminati ke keranjang atau hubungi admin melalui WhatsApp untuk membicarakan jumlah pesanan, pilihan custom, ketersediaan dan pengiriman. Harga akhir serta kebutuhan khusus dapat dikonfirmasi bersama admin sebelum transaksi.']
 ]
}
const editorial = {
 'Kursi Makan': ['Jual Kursi Makan Kayu Jati Jepara','Kursi makan untuk rumah, cafe dan restoran','Temukan kursi makan kayu jati dengan pilihan desain dan finishing untuk melengkapi meja makan Anda.','Pertimbangkan bentuk sandaran, bahan dudukan dan keserasian warna dengan meja makan. Untuk cafe atau restoran, diskusikan jumlah pesanan, tata ruang dan kebutuhan penggunaan dengan admin sebelum memilih.'],
 'Kursi Bar': ['Jual Kursi Bar Kayu Jati Jepara','Pilihan kursi untuk cafe, bar dan meja tinggi di rumah','Jelajahi kursi bar kayu jati Akoor Wood untuk area meja tinggi dan interior bernuansa natural.','Perhatikan tinggi meja dan posisi duduk ketika memilih kursi bar. Warna kayu dan bahan jok dapat didiskusikan agar selaras dengan konsep dapur, cafe atau restoran Anda.'],
 'Kursi Santai': ['Jual Kursi Santai Kayu Jati Minimalis Jepara','Pilihan kursi untuk ruang keluarga dan lounge','Temukan kursi santai kayu jati untuk sudut baca, ruang keluarga dan area lounge.','Padukan kursi santai dengan meja samping, pencahayaan dan ruang gerak yang memadai. Pilih karakter desain yang sesuai dengan suasana ruangan, lalu diskusikan finishing dan pilihan jok bersama admin.'],
 'Meja': ['Jual Meja Kayu Jati Jepara','Pilihan meja untuk melengkapi interior Anda','Lihat koleksi meja kayu jati Akoor Wood beserta foto, harga dan spesifikasinya.','Meja tamu dapat menjadi pelengkap sofa atau kursi santai di rumah maupun area lounge. Perhatikan bentuk, tinggi dan proporsi meja terhadap furniture di sekitarnya. Diskusikan pilihan finishing untuk menyelaraskan warna interior.']
}
export function categorySeo(c) {
 const e=editorial[c]||['Jual '+c+' Jepara',c+' dari Akoor Wood','Jelajahi pilihan '+c.toLowerCase()+' dari Akoor Wood beserta foto dan harga.','Bandingkan desain dan spesifikasi setiap produk, lalu diskusikan kebutuhan ruangan Anda dengan admin.']
 return {title:e[0],heading:e[0],subtitle:e[1],description:e[2],intro:e[2],sections:[['Memilih '+c.toLowerCase()+' sesuai kebutuhan',e[3]],['Informasi produk dan pemesanan','Buka detail produk untuk melihat foto, spesifikasi dan harga satuan. Hubungi admin melalui WhatsApp untuk memastikan ketersediaan, pilihan custom, jumlah pesanan dan pengiriman.']]}
}
