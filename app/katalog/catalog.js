'use client'
import ResponsiveImage from '../../components/product-cover-image'
import Link from 'next/link'
import { useState, useEffect, useRef } from 'react'
import { products, formatPrice } from '../../lib/products'
import { useFavorites } from '../../components/favorites'

import { categories, categoryUrl } from '../../lib/catalog-seo'
import { catalogPageSize } from '../../lib/catalog-pagination'
function CategoryIcon({category}) {
 const paths = {'Kursi Bar':'M7 4h10v5H7z M8 9l-2 13 M16 9l2 13 M7 16h10','Kursi Makan':'M7 3h10v10H7z M5 13h14v3H5z M7 16v6 M17 16v6','Kursi Santai':'M5 11V7a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4 M5 11a2 2 0 0 0-3 2v5h20v-5a2 2 0 0 0-3-2v4H5z M5 18v3 M19 18v3','Meja':'M3 7h18v4H3z M6 11l-2 10 M18 11l2 10'}
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 shrink-0">{paths[category]?<path d={paths[category]}/>:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>}</svg>
}

function Heart({filled}) {
 return <svg aria-hidden="true" viewBox="0 0 24 24" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" className="h-5 w-5"><path d="M20.8 8.5c0 4.2-8.8 10.1-8.8 10.1S3.2 12.7 3.2 8.5A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.3Z"/></svg>
}
export default function Catalog({initialCategory='',initialPage=1}) {
  const category = initialCategory
  const [query,setQuery] = useState('')
  const [sort,setSort] = useState('default')
  const [page,setPage] = useState(initialPage)
  const [pageSize,setPageSize] = useState(catalogPageSize)
  const pageSizeRef = useRef(catalogPageSize)
  const [favorites,updateFavorite] = useFavorites()
  const [onlyFavorites,setOnlyFavorites] = useState(false)
  const [view,setView] = useState('grid')
  useEffect(()=>{
    try {
      const params=new URLSearchParams(window.location.search)
      const q=params.get('q')||''
      if(q){setQuery(q);setPage(1)}
      if(params.get('favorit')==='1'){setOnlyFavorites(true);setPage(1)}
      if(localStorage.getItem('akoor-catalog-view-v1')==='list') setView('list')
    } catch {}
  },[])
  // Leave the indexed 12-product pages unchanged; adapt only the interactive grid.
  useEffect(()=>{
    const desktop=window.matchMedia('(min-width: 1280px)')
    const sync=()=>{
      const next=desktop.matches&&view==='grid'?10:catalogPageSize
      const previous=pageSizeRef.current
      if(next===previous)return
      pageSizeRef.current=next
      setPageSize(next)
      setPage(current=>Math.floor((current-1)*previous/next)+1)
    }
    sync()
    desktop.addEventListener('change',sync)
    return ()=>desktop.removeEventListener('change',sync)
  },[view])
  const toggleFavorite = sku => {
    updateFavorite(sku)
    if(onlyFavorites) setPage(1)
  }
  const changeView = mode => {setView(mode);try {localStorage.setItem('akoor-catalog-view-v1',mode)} catch {}}
  const filtered = products.filter(p => (!category || p.category === category) && (!onlyFavorites || favorites.includes(p.sku)) && query.trim().toLowerCase().split(/\s+/).every(term=>[p.name,p.sku,p.seoTitle,p.category,p.material,p.finishing,p.upholstery].join(' ').toLowerCase().includes(term)))
  if(sort==='low') filtered.sort((a,b)=>a.price-b.price)
  if(sort==='high') filtered.sort((a,b)=>b.price-a.price)
  if(sort==='name') filtered.sort((a,b)=>a.name.localeCompare(b.name,'id'))
  const pages = Math.max(1,Math.ceil(filtered.length/pageSize))
  const visible = filtered.slice((page-1)*pageSize,page*pageSize)
  const choose = c => {window.location.assign(categoryUrl(c))}
  const pageUrl = n => {const indexedPage=Math.floor((n-1)*pageSize/catalogPageSize)+1;return categoryUrl(category)+(indexedPage>1?'?page='+indexedPage:'')}
  const localFilter = Boolean(query.trim()||sort!=='default'||onlyFavorites||pageSize!==catalogPageSize)
  const go = n => {if(!localFilter){window.location.assign(pageUrl(n));return}setPage(n);document.getElementById('catalog-results')?.scrollIntoView({block:'start'})}
  const pageNumbers = Array.from({length:pages},(_,i)=>i+1).filter(n=>n===1||n===pages||Math.abs(n-page)<=1)
  return <div className="min-w-0">
    <nav aria-label="Kategori produk" className="flex flex-wrap gap-2 pb-5 sm:gap-3">{['',...categories].map(c=><a key={c} href={categoryUrl(c)} aria-current={category===c?'page':undefined} className={'inline-flex min-h-11 items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm '+(category===c?'border-[#a33b32] bg-[#a33b32] text-white':'border-[#e4e8e6] bg-[#f4f6f5] text-[#394743] hover:border-[#a33b32]')}><CategoryIcon category={c}/><span>{c||'Semua Produk'}</span><span className={'inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-medium leading-none tabular-nums '+(category===c?'bg-[#8a2f27] text-white':'bg-black/5')}>{c?products.filter(p=>p.category===c).length:products.length}</span></a>)}</nav>
    <section id="catalog-results" className="min-w-0 scroll-mt-36">
      <div className="grid gap-3 rounded-xl border border-[#e4e8e6] bg-[#f7f8f7] p-3 sm:grid-cols-[minmax(0,1fr)_minmax(170px,240px)] sm:p-4">
        <div className="relative min-w-0"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#65726c]"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input aria-label="Cari produk dalam katalog" type="search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} placeholder="Cari nama, model, atau kode produk..." className="block h-11 w-full min-w-0 rounded-full border border-[#e3e6e5] bg-white pl-12 pr-4 text-base outline-none focus:border-[#a33b32] sm:text-sm"/></div>
        <div className="relative min-w-0"><select aria-label="Urutkan produk" value={sort} onChange={e=>{setSort(e.target.value);setPage(1)}} className="block h-11 w-full appearance-none rounded-full border border-[#e3e6e5] bg-white pl-4 pr-10 text-base outline-none focus:border-[#a33b32] sm:text-sm"><option value="default">Urutan katalog</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option><option value="name">Nama A–Z</option></select><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2"><path d="m6 9 6 6 6-6"/></svg></div>
      </div>
      <div className="my-4 flex flex-wrap items-center justify-between gap-3 sm:my-5">
       <p aria-live="polite" className="text-xs text-[#65726c] sm:text-sm">{filtered.length?'Menampilkan '+((page-1)*pageSize+1)+'–'+Math.min(page*pageSize,filtered.length)+' dari '+filtered.length+' produk':'Tidak ada produk yang cocok.'}</p>
       <div className="flex items-center gap-2">
        <button type="button" aria-pressed={onlyFavorites} onClick={()=>{setOnlyFavorites(!onlyFavorites);setPage(1)}} className={'flex min-h-10 items-center gap-1.5 rounded-lg border px-3 text-xs font-medium '+(onlyFavorites?'border-[#a33b32] bg-[#a33b32] text-white':'border-[#e4e8e6] bg-white text-[#a33b32]')}><Heart filled={onlyFavorites}/>Favorit ({favorites.length})</button>
        <div className="flex rounded-lg border border-[#e4e8e6] bg-[#f4f6f5] p-0.5" role="group" aria-label="Tampilan katalog">
         {['grid','list'].map(mode=><button key={mode} type="button" aria-label={mode==='grid'?'Tampilan grid':'Tampilan daftar'} title={mode==='grid'?'Grid':'List'} aria-pressed={view===mode} onClick={()=>changeView(mode)} className={'flex h-9 w-9 items-center justify-center rounded-md '+(view===mode?'bg-[#a33b32] text-white':'text-[#394743]')}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">{mode==='grid'?<path d="M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"/>:<path d="M3 5h2 M8 5h13 M3 12h2 M8 12h13 M3 19h2 M8 19h13"/>}</svg></button>)}
        </div>
       </div>
      </div>
      <div className={view==='grid'?'flex flex-wrap justify-center gap-3 sm:gap-4 lg:gap-5':'grid grid-cols-1 gap-4 lg:grid-cols-2'}>
        {visible.map((p,i)=><article key={p.sku} className={'group flex min-w-0 overflow-hidden rounded-xl border border-[#e4e8e6] bg-white transition-shadow hover:shadow-md '+(view==='grid'?'flex-col shrink-0 grow-0 basis-[calc((100%_-_12px)/2)] sm:basis-[calc((100%_-_32px)/3)] lg:basis-[calc((100%_-_60px)/4)] xl:basis-[calc((100%_-_80px)/5)]':'flex-row items-stretch')}>
          <div className={'relative shrink-0 overflow-hidden bg-[#f7f8f7] '+(view==='grid'?'w-full':'w-[36%] max-w-[180px]')}><Link prefetch={false} href={'/produk/'+p.slug} className="block"><ResponsiveImage sizes={view==='grid'?'(min-width: 1344px) 240px, (min-width: 1280px) calc((100vw - 144px) / 5), (min-width: 1024px) calc((100vw - 124px) / 4), (min-width: 640px) calc((100vw - 80px) / 3), calc((100vw - 44px) / 2)':'(min-width: 640px) 180px, 36vw'} src={p.images[0]} alt={p.seoTitle||p.name} width={1080} height={1350} loading={i<2?"eager":"lazy"} fetchPriority={i===0?"high":"auto"} decoding="async" className="block aspect-[4/5] w-full object-contain transition duration-300 group-hover:scale-[1.025]"/></Link>
           <button type="button" aria-pressed={favorites.includes(p.sku)} aria-label={(favorites.includes(p.sku)?'Hapus favorit ':'Tambahkan favorit ')+p.name} onClick={()=>toggleFavorite(p.sku)} className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#edf0ee] bg-white text-[#a33b32] shadow-sm"><Heart filled={favorites.includes(p.sku)}/></button>
          </div>
          <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4"><p className="text-[10px] leading-relaxed text-[#65726c] sm:text-xs">{p.category}<span className="ml-1">· {p.sku}</span></p><h3 className="mt-1 text-sm font-semibold leading-snug sm:text-base"><Link prefetch={false} className="hover:text-[#a33b32]" href={'/produk/'+p.slug}>{p.name}</Link></h3><p className="mt-2 text-sm font-semibold text-[#a33b32] sm:text-lg">{formatPrice(p.price)}<span className="ml-1 text-[10px] font-normal text-[#65726c]">/ unit</span></p>{view==='list'&&<p className="mt-2 text-xs leading-relaxed text-[#65726c] sm:text-sm">{p.material}{p.finishing?' · '+p.finishing:''}</p>}<div className="mt-auto pt-3"><Link prefetch={false} href={'/produk/'+p.slug} className="flex min-h-10 items-center justify-center rounded-lg border border-[#e4e8e6] px-2 py-2 text-center text-xs font-semibold text-[#a33b32] transition hover:border-[#a33b32] sm:text-sm">Lihat Detail <span className="ml-1" aria-hidden="true">→</span></Link></div></div>
        </article>)}
      </div>
      {!filtered.length&&<div className="rounded-xl border border-[#e4e8e6] bg-[#f4f6f5] px-5 py-9 text-center"><p className="text-sm leading-relaxed text-[#65726c]">Coba kata kunci atau kategori lainnya.</p><button className="mt-3 text-sm font-semibold text-[#a33b32] underline" onClick={()=>{setQuery('');setOnlyFavorites(false);setSort('default');setPage(1);if(category)choose('')}}>Tampilkan semua produk</button></div>}
      {pages>1&&<nav aria-label="Halaman katalog" className="mt-8 flex flex-wrap items-center justify-center gap-2"><button aria-label="Halaman sebelumnya" disabled={page===1} onClick={()=>go(page-1)} className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e4e8e6] disabled:opacity-40">‹</button>{pageNumbers.map((n,i)=><span key={n} className="flex items-center gap-2">{i>0&&n-pageNumbers[i-1]>1&&<span>…</span>}<a href={pageUrl(n)} aria-current={page===n?'page':undefined} onClick={e=>{if(localFilter){e.preventDefault();go(n)}}} className={'flex h-10 min-w-10 items-center justify-center rounded-lg border px-3 '+(page===n?'border-[#a33b32] bg-[#a33b32] text-white':'border-[#e4e8e6] bg-white')}>{n}</a></span>)}<button aria-label="Halaman berikutnya" disabled={page===pages} onClick={()=>go(page+1)} className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#e4e8e6] disabled:opacity-40">›</button></nav>}
    </section>
    <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#eaf1f3] px-5 py-6 sm:px-8 sm:py-8"><div><h2 className="text-xl font-semibold tracking-tight">Butuh Furniture Custom?</h2><p className="mt-2 text-sm text-[#50605d]">Wujudkan desain sesuai konsep ruang Anda.</p></div><a href="https://wa.me/6281226162778" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#a33b32] px-5 py-3 text-sm font-semibold text-white">Konsultasi Sekarang →</a></div>
  </div>
}
