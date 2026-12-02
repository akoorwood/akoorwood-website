// Master katalog pilot Akoor Wood. Spesifikasi dan harga dari Excel; kategori editorial.
export const products = [
  {
    "sku": "AW-001",
    "name": "Kacang Chair",
    "slug": "kacang-chair",
    "category": "Kursi Makan",
    "seoTitle": "Kursi Makan Kacang Kayu Jati Jepara",
    "material": "Kayu Jati",
    "dimensions": {
      "length": 47,
      "width": 43,
      "height": 80
    },
    "finishing": "Rustic White Wash",
    "upholstery": "Kain Daphnie",
    "price": 550000,
    "description": "Kursi Makan Kacang Kayu Jati Jepara dari Akoor Wood dengan finishing Rustic White Wash. Dimensi 47 × 43 × 80 cm. Menggunakan bahan jok kain Daphnie.",
    "images": [
      "/aw-001-04.webp",
      "/aw-001-01.webp",
      "/aw-001-02.webp",
      "/aw-001-03.webp"
    ]
  },
  {
    "sku": "AW-002",
    "name": "Wing Bar Chair",
    "slug": "wing-bar-chair",
    "category": "Kursi Bar",
    "seoTitle": "Kursi Bar Sayap Kayu Jati Jepara",
    "material": "Kayu Jati",
    "dimensions": {
      "length": 54,
      "width": 53,
      "height": 109
    },
    "finishing": "Natural Wood",
    "upholstery": "Kain Daphnie",
    "price": 800000,
    "description": "Kursi Bar Sayap Kayu Jati Jepara dari Akoor Wood dengan finishing Natural Wood. Dimensi 54 × 53 × 109 cm. Menggunakan bahan jok kain Daphnie.",
    "images": [
      "/aw-002-01.webp",
      "/aw-002-02.webp",
      "/aw-002-03.webp",
      "/aw-002-04.webp"
    ]
  },
  {
    "sku": "AW-003",
    "name": "Nest Lounge Chair",
    "slug": "nest-lounge-chair",
    "category": "Kursi Santai",
    "seoTitle": "Kursi Santai Kayu Jati Minimalis",
    "material": "Kayu Jati",
    "dimensions": {
      "length": 61,
      "width": 64,
      "height": 67
    },
    "finishing": "Walnut",
    "upholstery": "Kain Daphnie",
    "price": 1450000,
    "description": "Kursi Santai Kayu Jati Minimalis dari Akoor Wood dengan finishing Walnut. Dimensi 61 × 64 × 67 cm. Menggunakan bahan jok kain Daphnie.",
    "images": [
      "/aw-003-01.webp",
      "/aw-003-02.webp",
      "/aw-003-03.webp",
      "/aw-003-04.webp"
    ]
  },
  {
    "sku": "AW-004",
    "name": "Zeno Lounge Chair",
    "slug": "zeno-lounge-chair",
    "category": "Kursi Santai",
    "seoTitle": "Kursi Santai Model Z Kayu Jati",
    "material": "Kayu Jati",
    "dimensions": {
      "length": 74,
      "width": 88,
      "height": 79
    },
    "finishing": "Natural Wood",
    "upholstery": "Kain Daphnie",
    "price": 1500000,
    "description": "Kursi Santai Model Z Kayu Jati dari Akoor Wood dengan finishing Natural Wood. Dimensi 74 × 88 × 79 cm. Menggunakan bahan jok kain Daphnie.",
    "images": [
      "/aw-004-01.webp",
      "/aw-004-02.webp",
      "/aw-004-03.webp",
      "/aw-004-04.webp"
    ]
  },
  {
    "sku": "AW-005",
    "name": "Coffee Table",
    "slug": "coffee-table",
    "category": "Meja",
    "seoTitle": "Meja Tamu Oval Kayu Jati",
    "material": "Kayu Jati",
    "dimensions": {
      "length": 100,
      "width": 50,
      "height": 40
    },
    "finishing": "Salak Brown",
    "upholstery": null,
    "price": 1600000,
    "description": "Meja Tamu Oval Kayu Jati dari Akoor Wood dengan finishing Salak Brown. Dimensi 100 × 50 × 40 cm.",
    "images": [
      "/aw-005-01.webp",
      "/aw-005-02.webp",
      "/aw-005-03.webp",
      "/aw-005-04.webp"
    ]
  },
  {
    "sku": "AW-006",
    "name": "Selly Curve Chair",
    "slug": "selly-curve-chair",
    "category": "Kursi Makan",
    "seoTitle": "Kursi Makan Selly Kayu Jati Minimalis",
    "material": "Kayu Jati",
    "dimensions": {
      "length": 55,
      "width": 55,
      "height": 73
    },
    "finishing": "Natural Wood",
    "upholstery": "Kain Daphnie",
    "price": 550000,
    "description": "Kursi Makan Selly Kayu Jati Minimalis dari Akoor Wood dengan finishing Natural Wood. Dimensi 55 × 55 × 73 cm. Menggunakan bahan jok kain Daphnie.",
    "images": [
      "/aw-006-01.webp",
      "/aw-006-02.webp",
      "/aw-006-03.webp",
      "/aw-006-04.webp"
    ]
  }
]

export const formatPrice = value => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value)
