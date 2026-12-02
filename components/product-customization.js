function MaterialIllustration({ fabric = false }) {
  const colors = fabric ? ['#c6b69e','#a3a18d','#8c7568','#d9cfc0'] : ['#d7b58b','#b38a5f','#805a3d','#50392b']
  return <svg viewBox="0 0 120 82" aria-hidden="true" className="h-auto w-full rounded-md">
    <defs><pattern id={fabric?'fabric-weave':'wood-grain'} width="8" height="8" patternUnits="userSpaceOnUse">
      {fabric ? <path d="M0 1h8M1 0v8M0 5h8M5 0v8" stroke="#fff" strokeOpacity=".22" strokeWidth=".7"/> : <path d="M0 2Q4 0 8 2M0 6Q4 4 8 6" fill="none" stroke="#39291f" strokeOpacity=".25" strokeWidth=".8"/>}
    </pattern></defs>
    <rect width="120" height="82" rx="7" fill="#e9dfd1"/>
    {colors.map((color,i)=><g key={color} transform={'translate('+(9+i*25)+' '+(12+(i%2)*5)+') rotate(-8 12 28)'}><rect width="28" height="56" rx="2" fill={color} stroke="#fff" strokeOpacity=".5"/><rect width="28" height="56" rx="2" fill={fabric?'url(#fabric-weave)':'url(#wood-grain)'}/></g>)}
  </svg>
}
export default function ProductCustomization({ product }) {
  const hasJok = Boolean(product.upholstery?.trim())
  const hasFinishing = product.customFinishing !== false
  if (!hasJok && !hasFinishing) return null
  return <section aria-labelledby="customization-title" className="mt-8 rounded-xl border border-[#dfcdbb] bg-[#f5ede3] p-5">
    <h2 id="customization-title" className="text-xl font-semibold text-[#6f392b]">Sesuai Selera Anda</h2>
    <p className="mt-2 text-sm leading-relaxed text-[#66564b]">Punya warna favorit atau ingin menyesuaikan furniture dengan ruangan Anda? Tentu bisa!</p>
    <div className="mt-4 divide-y divide-[#dfcdbb]">
      {hasJok && <div className="flex items-center gap-3 py-4"><div className="w-24 shrink-0 sm:w-28"><MaterialIllustration fabric /></div><div><h3 className="font-semibold">Custom Jok</h3><p className="mt-1 text-sm leading-relaxed text-[#66564b]">Ingin bahan kain atau warna jok yang berbeda? Anda bisa memilih sesuai selera.</p></div></div>}
      {hasFinishing && <div className="flex items-center gap-3 py-4"><div className="w-24 shrink-0 sm:w-28"><MaterialIllustration /></div><div><h3 className="font-semibold">Custom Warna Kayu</h3><p className="mt-1 text-sm leading-relaxed text-[#66564b]">Suka warna kayu natural, lebih terang, atau lebih gelap? Warna finishing bisa kami sesuaikan dengan keinginan Anda.</p></div></div>}
    </div>
    <p className="border-t border-[#dfcdbb] pt-3 text-xs leading-relaxed text-[#66564b]">Gambar hanya sebagai contoh. Punya pilihan lain? Yuk, diskusikan bersama kami.</p>
  <a href="/custom" className="mt-4 inline-flex rounded-full border border-[#a63d32] px-4 py-2 text-sm font-semibold text-[#a63d32] hover:bg-[#ead8ca]">Jelajahi Pilihan Custom →</a></section>
}
