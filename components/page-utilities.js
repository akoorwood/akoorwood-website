'use client'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'

const iconPaths = {
 moon: 'M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z',
 sun: 'M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 share: 'M12 16V3m-4 4 4-4 4 4M6 12H5a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-2-2h-1',
 up: 'M12 19V5m-6 6 6-6 6 6'
}
function Icon({name}) {
 return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[21px] w-[21px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={iconPaths[name]}/></svg>
}
export function HeaderUtilities({className=''}) {
 const [dark,setDark]=useState(false)
 const [notice,setNotice]=useState('')
 useEffect(()=>{
  const sync=()=>setDark(document.documentElement.dataset.theme==='dark')
  sync()
  window.addEventListener('akoor-theme',sync)
  window.addEventListener('storage',sync)
  return ()=>{window.removeEventListener('akoor-theme',sync);window.removeEventListener('storage',sync)}
 },[])
 useEffect(()=>{if(!notice)return;const id=setTimeout(()=>setNotice(''),2400);return()=>clearTimeout(id)},[notice])
 const toggle=()=>{
  const next=document.documentElement.dataset.theme!=='dark'
  document.documentElement.dataset.theme=next?'dark':'light'
  try{localStorage.setItem('akoor-theme',next?'dark':'light')}catch{}
  window.dispatchEvent(new Event('akoor-theme'))
 }
 const share=async()=>{
  const url=window.location.href
  if(navigator.share){try{await navigator.share({title:document.title,url});return}catch(e){if(e?.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(url);setNotice('Tautan disalin')}catch{window.prompt('Salin tautan halaman ini',url)}
 }
 const cls='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#e3e6e5] bg-[#f4f6f5] text-[#394743] transition hover:bg-[#e9edeb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a33b32] sm:w-10'
 return <div className={'relative items-center gap-0.5 '+className}>
  <button type="button" className={cls} onClick={toggle} aria-label={dark?'Aktifkan mode terang':'Aktifkan mode gelap'} title={dark?'Mode terang':'Mode gelap'} aria-pressed={dark}><Icon name={dark?'sun':'moon'}/></button>
  <button type="button" className={cls} onClick={share} title="Bagikan halaman" aria-label="Bagikan halaman"><Icon name="share"/></button>
  {notice&&<span role="status" className="absolute right-0 top-full z-[60] mt-2 whitespace-nowrap rounded-lg border border-[#e4e7e6] bg-white px-3 py-2 text-xs shadow-md">{notice}</span>}
 </div>
}
export function BackToTop() {
 const pathname=usePathname()
 const [visible,setVisible]=useState(false)
 useEffect(()=>{
  const update=()=>setVisible(window.scrollY>420)
  update()
  window.addEventListener('scroll',update,{passive:true})
  return ()=>window.removeEventListener('scroll',update)
 },[pathname])
 if(!visible)return null
 return <button type="button" aria-label="Kembali ke atas" title="Kembali ke atas" onClick={()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#e4e7e6] bg-white text-[#a33b32] shadow-lg transition hover:bg-[#f9eeec] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#a33b32] sm:bottom-6 sm:right-6"><Icon name="up"/></button>
}
