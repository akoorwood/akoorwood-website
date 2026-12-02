export default function ProductCustomization({ product }) {
  const hasJok = Boolean(product.upholstery?.trim())
  const hasFinishing = product.customFinishing !== false
  if (!hasJok && !hasFinishing) return null
  return <section aria-labelledby="customization-title" className="mt-8 rounded-xl border border-[#dfcdbb] bg-[#f5ede3] p-5">
    <h2 id="customization-title" className="font-serif text-2xl font-bold text-[#6f392b]">Sesuai Selera Anda</h2>
    <p className="mt-2 text-sm leading-relaxed text-[#66564b]">Punya warna favorit atau ingin menyesuaikan furniture dengan ruangan Anda? Tentu bisa!</p>
    <div className="mt-4 divide-y divide-[#dfcdbb]">
      {hasJok && <div className="flex items-center gap-3 py-4"><div className="w-28 shrink-0 sm:w-40"><img src="/custom-fabric.webp" alt="Ilustrasi pilihan kain jok" className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy"/></div><div><h3 className="font-semibold">Custom Jok</h3><p className="mt-1 text-sm leading-relaxed text-[#66564b]">Ingin bahan kain atau warna jok yang berbeda? Anda bisa memilih sesuai selera.</p></div></div>}
      {hasFinishing && <div className="flex items-center gap-3 py-4"><div className="w-28 shrink-0 sm:w-40"><img src="/custom-finishing.webp" alt="Ilustrasi panel finishing kayu" className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy"/></div><div><h3 className="font-semibold">Custom Warna Kayu</h3><p className="mt-1 text-sm leading-relaxed text-[#66564b]">Suka warna kayu natural, lebih terang, atau lebih gelap? Warna finishing bisa kami sesuaikan dengan keinginan Anda.</p></div></div>}
    </div>
    <p className="border-t border-[#dfcdbb] pt-3 text-xs leading-relaxed text-[#66564b]">Gambar hanya sebagai contoh. Punya pilihan lain? Yuk, diskusikan bersama kami.</p>
  <a href="/custom" className="mt-4 inline-flex rounded-full border border-[#a63d32] px-4 py-2 text-sm font-semibold text-[#a63d32] hover:bg-[#ead8ca]">Jelajahi Pilihan Custom →</a></section>
}
