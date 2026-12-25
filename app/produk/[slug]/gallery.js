'use client'
import ResponsiveImage from '../../../components/image-view'
import { useState } from 'react'
export default function Gallery({images,title,variants={}}) {
 const [index,setIndex]=useState(0)
 const [zoom,setZoom]=useState(false)
 return <div className="min-w-0 lg:grid lg:grid-cols-[minmax(0,1fr)_calc(20%_-_5px)] lg:gap-3 lg:items-stretch">
 <div className="relative overflow-hidden rounded-2xl bg-white">
 <button type="button" onClick={()=>setZoom(true)} className="block w-full" aria-label="Perbesar foto"><ResponsiveImage sizes="(min-width: 1200px) 510px, (min-width: 1024px) 40vw, calc(100vw - 32px)" entry={variants[images[index]]} src={images[index]} alt={title+' - foto '+(index+1)} width={1080} height={1350} fetchPriority="high" decoding="async" className="aspect-[4/5] w-full object-contain"/></button>
 <button type="button" aria-label="Perbesar foto produk" onClick={()=>setZoom(true)} className="absolute bottom-3 right-3 rounded-full bg-white p-3 shadow"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="10" cy="10" r="6"/><path d="m15 15 5 5M7 10h6M10 7v6"/></svg></button>
 </div>
 <div className="mt-3 grid grid-cols-4 gap-2 lg:relative lg:mt-0 lg:block"><div className="contents lg:absolute lg:inset-0 lg:grid lg:grid-cols-1 lg:gap-2 lg:overflow-y-auto" style={{gridTemplateRows:`repeat(${Math.min(images.length,4)}, minmax(0,1fr))`,gridAutoRows:`calc((100% - 24px) / 4)`}}>{images.map((src,i)=><button type="button" key={src} aria-label={'Lihat foto '+(i+1)} aria-pressed={i===index} onClick={()=>setIndex(i)} className={'min-h-0 overflow-hidden rounded-2xl border-2 bg-white p-0.5 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32] '+(i===index?'border-[#a33b32]':'border-[#e4e8e6] hover:border-[#a33b32]/50')}><ResponsiveImage sizes="(min-width: 1024px) 130px, 25vw" entry={variants[src]} src={src} alt={title+' - foto '+(i+1)} width={1080} height={1350} loading="lazy" decoding="async" className="aspect-[4/5] w-full rounded-xl object-contain lg:h-full lg:aspect-auto"/></button>)}</div></div>
 {zoom&&<div role="dialog" aria-modal="true" aria-label="Foto produk diperbesar" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4" onClick={()=>setZoom(false)}><button type="button" autoFocus onKeyDown={e=>{if(e.key==='Escape')setZoom(false)}} className="absolute right-4 top-4 rounded-full bg-white px-4 py-2" aria-label="Tutup foto">✕</button><img src={images[index]} alt={title} className="max-h-[90vh] max-w-full object-contain"/></div>}
 </div>
}
