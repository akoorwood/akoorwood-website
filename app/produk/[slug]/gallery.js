'use client'
import { useState } from 'react'
export default function Gallery({images,title}) {
 const [index,setIndex]=useState(0)
 const [zoom,setZoom]=useState(false)
 const move=n=>setIndex(i=>(i+n+images.length)%images.length)
 return <div className="min-w-0 lg:grid lg:grid-cols-[72px_minmax(0,1fr)] lg:items-start lg:gap-3">
 <div className="relative overflow-hidden rounded-xl bg-white lg:col-start-2 lg:row-start-1">
 <button type="button" onClick={()=>setZoom(true)} className="block w-full" aria-label="Perbesar foto"><img src={images[index]} alt={title+' - foto '+(index+1)} width={1080} height={1350} className="aspect-[4/5] w-full object-contain lg:max-h-[510px]"/></button>
 <button type="button" aria-label="Foto sebelumnya" onClick={()=>move(-1)} className="absolute left-3 top-1/2 rounded-full bg-white px-4 py-2 shadow">‹</button>
 <button type="button" aria-label="Foto berikutnya" onClick={()=>move(1)} className="absolute right-3 top-1/2 rounded-full bg-white px-4 py-2 shadow">›</button>
 </div>
 <div className="mt-3 grid grid-cols-4 gap-2 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:grid-cols-1 lg:max-h-[510px] lg:overflow-y-auto">{images.map((src,i)=><button type="button" key={src} aria-label={'Lihat foto '+(i+1)} aria-pressed={i===index} onClick={()=>setIndex(i)} className={'overflow-hidden rounded-lg border-2 '+(i===index?'border-[#bd101b]':'border-transparent')}><img src={src} alt={title+' - foto '+(i+1)} width={1080} height={1350} className="aspect-[4/5] w-full object-contain"/></button>)}</div>
 {zoom&&<div role="dialog" aria-modal="true" aria-label="Foto produk diperbesar" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={()=>setZoom(false)}><button type="button" autoFocus onKeyDown={e=>{if(e.key==='Escape')setZoom(false)}} className="absolute right-4 top-4 rounded-full bg-white px-4 py-2" aria-label="Tutup foto">✕</button><img src={images[index]} alt={title} className="max-h-[90vh] max-w-full object-contain"/></div>}
 </div>
}
