'use client'
import {useState} from 'react'
export function DetailIcon({type}) {
 const paths={layers:'M2 8l10-5 10 5-10 5z M2 12l10 5 10-5 M2 16l10 5 10-5',brush:'M4 20l4-1 13-13-3-3L5 16z',ruler:'M3 17L17 3l4 4L7 21z M8 12l3 3 M12 8l3 3',settings:'M12 2v4 M12 18v4 M2 12h4 M18 12h4 M5 5l3 3 M16 16l3 3 M5 19l3-3 M16 8l3-3 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10',shield:'M12 2l9 4v6c0 5-9 10-9 10S3 17 3 12V6z M8 12l3 3 5-6',tools:'M4 3l17 17 M3 7l4-4 M3 21l18-18 M17 3h4v4',truck:'M2 5h13v13H2z M15 9h4l3 4v5h-7 M5 18a2 2 0 1 0 4 0 M16 18a2 2 0 1 0 4 0',headset:'M3 14v-3a9 9 0 0 1 18 0v5l-4 5h-5 M3 11h4v7H3z M17 11h4v7h-4z'}
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 shrink-0 text-[#8f352c]"><path d={paths[type]}/></svg>
}
export default function ProductTabs({product:p}){
 const [active,setActive]=useState('Deskripsi')
 const names=['Deskripsi','Spesifikasi','Pengiriman','Ulasan']
 const specs=[['Material',p.material],['Panjang',p.dimensions.length+' cm'],['Lebar',p.dimensions.width+' cm'],['Tinggi',p.dimensions.height+' cm'],['Tinggi dudukan',p.dimensions.seatHeight!=null?p.dimensions.seatHeight+' cm':null],['Finishing',p.finishing],['Bahan jok',p.upholstery]]
 return <section className="overflow-hidden rounded-xl border border-[#eadfd3] bg-[#fbf8f4]"><div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#eadfd3] bg-[#f3e6d7]">{names.map(n=><button type="button" key={n} aria-pressed={active===n} onClick={()=>setActive(n)} className={'px-3 py-3 text-sm font-semibold '+(active===n?'bg-[#bd101b] text-white':'hover:bg-[#eadfd3]')}>{n}</button>)}</div><div className="space-y-3 p-5 text-sm leading-relaxed">{active==='Deskripsi'?p.description.split(/\n\n+/).map((v,i)=><p key={i}>{v}</p>):active==='Spesifikasi'?<dl className="divide-y divide-[#eadfd3]">{specs.filter(([,v])=>v).map(([k,v])=><div key={k} className="flex justify-between gap-3 py-2"><dt>{k}</dt><dd>{v}</dd></div>)}</dl>:active==='Pengiriman'?<p>Biaya, estimasi waktu, dan ketersediaan pengiriman dikonfirmasi bersama admin sebelum pemesanan.</p>:<p>Fitur ulasan pelanggan belum tersedia.</p>}</div></section>
}
