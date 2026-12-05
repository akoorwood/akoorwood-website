function CustomIcon({ type }) {
  return <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 shrink-0 text-[#6f392b]">
    {type === "chair" ? <><path d="M9 16 11 5q1-2 4-2l10 2q2 1 1 4l-2 10M7 14q-4 0-4 5v3l17 3 8-5v-4q0-3-4-2l-4 5-13-2zM6 23l-1 6m15-4v5m6-9 2 6"/></> : <><path d="m2 9 14-7 14 7-14 8zM2 15l14 8 14-8M2 21l14 8 14-8"/></>}
  </svg>
}
const fabric = [["Ivory","#ded0b8"],["Sand","#bca184"],["Olive","#666849"],["Grey","#777574"],["Terracotta","#a4522e"]]
const wood = [["Natural","#d8ac70"],["Oak","#ac783e"],["Teak","#995b30"],["Walnut","#69432d"],["Espresso","#402a20"]]
function Swatches({ items, type }) {
  return <div className="mt-3 grid grid-cols-5 gap-1.5">
    {items.map(([name,color]) => <div key={name} className="min-w-0 text-center"><div aria-hidden="true" className="aspect-[6/5] rounded-md border border-black/10" style={{backgroundColor:color,backgroundImage:`url(https://fzvatnaivygulzdxuegk.supabase.co/storage/v1/object/public/article-images/swatch-${type==="fabric"?"kain":"kayu"}-${name.toLowerCase()}.webp)`,backgroundSize:"cover",backgroundPosition:"center"}}/><span className="mt-1 block text-[10px] leading-tight text-[#554238]">{name}</span></div>)}
  </div>
}
function CustomRow({type,title,description,src,alt,items}) {
  return <div className="grid items-center gap-3 py-4 min-[480px]:grid-cols-[minmax(0,35%)_minmax(0,1fr)]">
    <img src={src} alt={alt} className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy"/>
    <div className="min-w-0"><div className="flex items-start gap-2"><CustomIcon type={type==="fabric"?"chair":"wood"}/><div><h3 className="font-semibold text-[#3c2a20]">{title}</h3><p className="text-sm leading-snug text-[#66564b]">{description}</p></div></div><Swatches items={items} type={type}/></div>
  </div>
}
export default function ProductCustomization({ product }) {
  const hasJok = Boolean(product.upholstery?.trim())
  const hasFinishing = product.customFinishing !== false
  if (!hasJok && !hasFinishing) return null
  return <section aria-labelledby="customization-title" className="mt-8 rounded-xl border border-[#dfcdbb] bg-[#f7eee3] p-4 sm:p-5" style={{backgroundImage:"url('/customization-bg.webp')",backgroundSize:"cover",backgroundPosition:"right top",backgroundRepeat:"no-repeat"}}>
    <h2 id="customization-title" className="inline-block font-serif text-2xl font-bold text-[#6f392b]">Sesuai Selera Anda<svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="block h-3 w-full text-[#a63d32]" fill="none"><path d="M2 3 C65 25 175 -7 248 6 Q280 11 298 2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg></h2>
    <p className="mt-2 text-sm leading-relaxed text-[#66564b]">Punya warna favorit atau ingin menyesuaikan furniture dengan ruangan Anda? Tentu bisa!</p>
    <div className="mt-2 divide-y divide-[#dfcdbb]">
      {hasJok && <CustomRow type="fabric" title="Custom Jok" description="Pilih bahan dan warna kain jok sesuai selera dan kebutuhan Anda." src="/custom-fabric.webp" alt="Ilustrasi pilihan kain jok" items={fabric}/>}
      {hasFinishing && <CustomRow type="wood" title="Custom Warna Kayu" description="Pilih warna finishing kayu yang sesuai dengan gaya ruangan Anda." src="/custom-finishing.webp" alt="Ilustrasi panel finishing kayu" items={wood}/>}
    </div>
    <div className="flex flex-wrap items-center gap-3 border-t border-[#dfcdbb] pt-3"><div className="flex flex-1 items-start gap-2 text-xs leading-relaxed text-[#66564b]"><svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4 shrink-0"><circle cx="10" cy="10" r="8"/><path d="M10 9v5m0-8v1"/></svg><p>Warna hanya ilustrasi, bukan sampel aktual. Punya pilihan lain? Yuk, diskusikan bersama kami.</p></div><a href="/custom" className="inline-flex shrink-0 rounded-full border border-[#a63d32] px-3 py-2 text-xs font-semibold text-[#a63d32] hover:bg-[#ead8ca]">Jelajahi Pilihan Custom →</a></div>
  </section>
}
