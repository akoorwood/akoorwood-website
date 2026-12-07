# Standar upload produk Akoor Wood

Operator memasukkan data faktual: SKU unik, nama produk, kategori, material, dimensi cm (tinggi dudukan bila relevan), finishing, jok bila ada, harga satuan IDR, foto asli berurutan dan informasi desain/penggunaan. Jangan menebak data yang belum diketahui.

Sebelum publikasi: validasi SKU dan slug unik, kategori yang benar, harga positif, dimensi valid, URL foto dapat diakses, hak penggunaan foto, dan deskripsi sesuai fakta. Slug huruf kecil dengan tanda hubung; jangan mengubah slug produk terbit tanpa redirect. Buat deskripsi editorial unik dan seoTitle unik; seoDescription opsional dengan fallback otomatis. Alt foto harus faktual; jangan menebak sudut foto. Jangan membuat klaim stok, rating, garansi atau sertifikasi tanpa bukti.

Template halaman otomatis menghasilkan canonical, metadata sosial, Product dan BreadcrumbList JSON-LD; sitemap mengambil produk dari master katalog. Setelah publikasi periksa HTTP 200, canonical, foto, harga, rich results dan sitemap. Gunakan Google Search Console untuk pemantauan indeks.

Saat ini master produk masih lib/products.js. Portal upload, validasi otomatis sebelum publikasi, otorisasi operator, audit log dan pemulihan kegagalan belum diimplementasikan. Dokumen ini adalah standar operasional, bukan bukti fitur tersebut sudah tersedia.
