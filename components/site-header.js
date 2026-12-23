'use client'
import ResponsiveImage from './responsive-image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { CartIcon } from './cart'
import { useFavorites } from './favorites'
import WhatsAppIcon from './whatsapp-icon'
import { HeaderUtilities } from './page-utilities'

const nav = [
 ['Katalog', '/katalog'], ['Koleksi', '/koleksi'], ['Custom Furniture', '/custom'],
 ['Artikel & Panduan', '/artikel'], ['Tentang Kami', '/tentang-kami']
]
const categories = [['Kursi Makan','kursi-makan'],['Kursi Santai','kursi-santai'],['Kursi Bar','kursi-bar'],['Meja','meja']]
const wa = 'https://wa.me/6281226162778?text=' + encodeURIComponent('Halo Admin Akoor Wood, saya ingin berkonsultasi mengenai kebutuhan furniture.')
function Icon({ type }) {
 const paths = { search:'M21 21l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0', heart:'M20.8 8.5c0 4.2-8.8 10.1-8.8 10.1S3.2 12.7 3.2 8.5A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.3Z', menu:'M4 6h16M4 12h16M4 18h16', close:'M6 6l12 12M18 6L6 18' }
 return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[type]}/></svg>
}
function Search({className=''}) {
 return <form action="/katalog#catalog-results" method="get" role="search" className={'relative min-w-0 '+className}>
  <label htmlFor={'search-'+(className.includes('lg:hidden')?'mobile':'desktop')} className="sr-only">Cari furnitur</label>
  <input id={'search-'+(className.includes('lg:hidden')?'mobile':'desktop')} name="q" type="search" placeholder="Cari kursi, meja, atau nama produk..." className="h-11 w-full rounded-lg border border-[#e3e6e5] bg-[#f7f8f8] pl-4 pr-12 text-base text-[#27312f] placeholder:text-[#6e7876] focus:border-[#a33b32] focus:bg-white focus:outline-none lg:text-sm"/>
  <button type="submit" aria-label="Cari produk" className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-r-lg text-[#465552] hover:text-[#a33b32]"><Icon type="search"/></button>
 </form>
}
export default function SiteHeader() {
 const [open,setOpen]=useState(false)
 const [favorites]=useFavorites()
 const pathname=usePathname()
 useEffect(()=>{setOpen(false)},[pathname])
 useEffect(()=>{const close=e=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[])
 const active=href=>pathname===href||(href!=='/'&&pathname.startsWith(href+'/'))
 return <header className="site-header sticky top-0 z-50 border-b border-[#e4e7e6] bg-white text-[#283431]">
  <div className="mx-auto flex h-[65px] max-w-[1344px] items-center justify-between gap-2 px-3 sm:gap-5 sm:px-6 lg:h-[76px] lg:px-8">
   <Link prefetch={false} href="/" aria-label="Akoor Wood, beranda" className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2.5"><ResponsiveImage sizes="(min-width: 640px) 40px, 32px" src="/akoor-logo-transparant.png" alt="" className="h-8 w-8 shrink-0 object-contain sm:h-10 sm:w-10"/><span className="whitespace-nowrap text-[15px] font-bold tracking-[.08em] text-[#a33b32] sm:text-xl">AKOOR WOOD</span></Link>
   <Search className="hidden max-w-[520px] flex-1 lg:block"/>
   <div className="flex shrink-0 items-center gap-0.5 sm:gap-3">
    <HeaderUtilities className="hidden lg:flex"/>
    <a href="/katalog?favorit=1#catalog-results" aria-label={'Favorit, '+favorites.length+' produk'} title="Favorit" className="relative flex h-10 items-center gap-2 rounded-lg px-2 text-[#394743] hover:bg-[#f4f6f5]"><Icon type="heart"/><span className="hidden text-sm font-medium xl:inline">Favorit</span>{favorites.length>0&&<span className="absolute -right-0.5 -top-0.5 rounded-full bg-[#a33b32] px-1.5 text-[10px] text-white">{favorites.length}</span>}</a>
    <CartIcon/>
    <button type="button" className="flex h-10 w-10 items-center justify-center rounded-lg text-[#394743] hover:bg-[#f4f6f5] lg:hidden" aria-label={open?'Tutup menu':'Buka menu'} aria-expanded={open} aria-controls="mobile-navigation" onClick={()=>setOpen(v=>!v)}><Icon type={open?'close':'menu'}/></button>
   </div>
  </div>
  <div className="mx-auto flex max-w-[1344px] items-center gap-2 px-3 pb-3 sm:px-6 lg:hidden"><Search className="flex-1 lg:hidden"/><HeaderUtilities className="flex shrink-0 lg:hidden"/></div>
  <div className="hidden border-t border-[#f0f1f0] lg:block"><div className="mx-auto flex max-w-[1344px] items-center justify-between gap-4 px-8">
   <nav aria-label="Navigasi utama" className="flex items-center gap-7 xl:gap-9">{nav.map(([label,href])=><Link prefetch={false} key={href} href={href} onClick={()=>setOpen(false)} aria-current={active(href)?'page':undefined} className={'border-b-2 py-3 text-sm font-medium transition-colors hover:text-[#a33b32] '+(active(href)?'border-[#a33b32] text-[#a33b32]':'border-transparent text-[#394743]')}>{label}</Link>)}</nav>
   <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 whitespace-nowrap py-3 text-sm font-semibold text-[#a33b32] hover:underline"><WhatsAppIcon className="h-[18px] w-[18px] shrink-0"/> Konsultasi WhatsApp</a>
  </div></div>
  {open&&<nav id="mobile-navigation" aria-label="Navigasi mobile" className="max-h-[65dvh] overflow-y-auto border-t border-[#e4e7e6] bg-white px-4 pb-5 shadow-lg lg:hidden">
   <Link prefetch={false} href="/" className="block border-b border-[#eef0ee] py-3.5 font-semibold">Beranda</Link>
   {nav.map(([label,href])=><Link prefetch={false} key={href} href={href} onClick={()=>setOpen(false)} aria-current={active(href)?'page':undefined} className="block border-b border-[#eef0ee] py-3.5 font-medium hover:text-[#a33b32]">{label}</Link>)}
   <div className="grid grid-cols-2 gap-2 py-4">{categories.map(([label,slug])=><Link prefetch={false} key={slug} href={'/katalog/'+slug} className="rounded-lg bg-[#f5f7f6] p-3 text-sm">{label}</Link>)}</div>
   <Link prefetch={false} href="/workshop" className="block py-3 text-sm">Workshop</Link>
   <a href={wa} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-[#a33b32] p-3 text-center font-semibold text-white"><WhatsAppIcon/> Konsultasi WhatsApp</a>
  </nav>}
 </header>
}
