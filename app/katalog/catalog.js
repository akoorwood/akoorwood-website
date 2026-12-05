'use client'
import { useState, useEffect } from 'react'
import { products, formatPrice } from '../../lib/products'

import { categories, categoryUrl } from '../../lib/catalog-seo'
const pageSize = 10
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
  const [favorites,setFavorites] = useState([])
  const [onlyFavorites,setOnlyFavorites] = useState(false)
  const [view,setView] = useState('grid')
  useEffect(()=>{
    try {
      const saved=JSON.parse(localStorage.getItem('akoor-favorites-v1')||'[]')
      if(Array.isArray(saved)) setFavorites(saved.filter(x=>typeof x==='string'))
      if(localStorage.getItem('akoor-catalog-view-v1')==='list') setView('list')
    } catch {}
  },[])
  const toggleFavorite = sku => {
    const next=favorites.includes(sku)?favorites.filter(x=>x!==sku):[...favorites,sku]
    setFavorites(next)
    if(onlyFavorites) setPage(1)
    try {localStorage.setItem('akoor-favorites-v1',JSON.stringify(next))} catch {}
  }
  const changeView = mode => {setView(mode);try {localStorage.setItem('akoor-catalog-view-v1',mode)} catch {}}
  const filtered = products.filter(p => (!category || p.category === category) && (!onlyFavorites || favorites.includes(p.sku)) && [p.name,p.sku,p.seoTitle,p.category].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  if(sort==='low') filtered.sort((a,b)=>a.price-b.price)
  if(sort==='high') filtered.sort((a,b)=>b.price-a.price)
  if(sort==='name') filtered.sort((a,b)=>a.name.localeCompare(b.name,'id'))
  const pages = Math.max(1,Math.ceil(filtered.length/pageSize))
  const visible = filtered.slice((page-1)*pageSize,page*pageSize)
  const choose = c => {window.location.assign(categoryUrl(c))}
  const pageUrl = n => categoryUrl(category)+(n>1?'?page='+n:'')
  const localFilter = Boolean(query.trim()||sort!=='default'||onlyFavorites)
  const go = n => {if(!localFilter){window.location.assign(pageUrl(n));return}setPage(n);document.getElementById('catalog-results')?.scrollIntoView({block:'start'})}
  const pageNumbers = Array.from({length:pages},(_,i)=>i+1).filter(n=>n===1||n===pages||Math.abs(n-page)<=1)
  return <div className="grid items-start gap-4 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-6 xl:grid-cols-[260px_minmax(0,1fr)] xl:gap-7">
    <aside className="min-w-0">
      <div className="lg:rounded-xl lg:border lg:border-[#e4d5c5] lg:bg-[#f4ece1] lg:p-4">
       <h2 className="mb-4 hidden items-center gap-3 border-b border-[#e4d5c5] pb-4 font-semibold text-[#542d1d] lg:flex"><CategoryIcon/>Kategori Produk</h2>
       <nav aria-label="Kategori produk" className="flex gap-2 overflow-x-auto pb-1 lg:block lg:space-y-2 lg:overflow-visible lg:pb-0">{['',...categories].map(c=><a key={c} href={categoryUrl(c)} aria-current={category===c?'page':undefined} className={'flex min-w-[70px] flex-1 flex-col items-center justify-center gap-1 rounded-lg px-2 py-2.5 text-center text-[11px] font-medium lg:flex-row lg:justify-start lg:gap-3 lg:px-3 lg:py-3.5 lg:text-left lg:text-sm '+(category===c?'bg-[#96382e] text-white':'bg-[#f1e7da] text-[#633d2d] hover:bg-[#e9d8c6] lg:bg-transparent')}><CategoryIcon category={c}/><span className="lg:flex-1">{c||'Semua Produk'}</span><span className="hidden rounded-full bg-black/5 px-2 py-0.5 text-xs lg:inline">{c?products.filter(p=>p.category===c).length:products.length}</span></a>)}</nav>
      </div>
      <div className="relative mt-5 hidden overflow-hidden rounded-xl bg-[#593321] p-5 text-white lg:block" style={{backgroundImage:"linear-gradient(90deg,rgba(65,32,17,.94),rgba(65,32,17,.65)),url('/akoor-hero-interior.png')",backgroundSize:'cover',backgroundPosition:'right'}}>
       <h2 className="font-serif text-xl font-bold">Butuh Furniture Custom?</h2><p className="mt-2 text-sm leading-relaxed text-[#f4e5d5]">Wujudkan desain sesuai konsep ruang Anda.</p><a href="https://wa.me/6281226162778" className="mt-5 block rounded-lg bg-[#f4e5d5] px-3 py-3 text-center text-xs font-semibold text-[#593321]">Konsultasi Sekarang →</a>
      </div>
    </aside>
    <section id="catalog-results" className="min-w-0 scroll-mt-28">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(145px,0.85fr)] items-center gap-2 sm:grid-cols-[minmax(0,3.3fr)_minmax(0,1fr)] sm:gap-6 xl:gap-8">
        <div className="relative min-w-0 flex-1"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#873c29]"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg><input aria-label="Cari produk" type="search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} placeholder="Cari produk..." className="block h-11 w-full min-w-0 rounded-lg border border-[#dfcdbb] bg-[#fcf9f5] pl-9 pr-2 text-base sm:pl-10 sm:text-sm" style={{WebkitAppearance:"none",appearance:"none",boxSizing:"border-box"}}/></div>
        <div className="relative min-w-0"><select aria-label="Urutkan produk" value={sort} onChange={e=>{setSort(e.target.value);setPage(1)}} className="block h-11 w-full min-w-0 rounded-lg border border-[#dfcdbb] bg-[#fcf9f5] pl-2 pr-7 text-base text-[#39291f] sm:pl-3 sm:pr-9 sm:text-sm" style={{WebkitAppearance:'none',appearance:'none',boxSizing:'border-box'}}><option value="default">Urutan katalog</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option><option value="name">Nama A–Z</option></select><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-[#873c29] sm:right-3"><path d="m6 9 6 6 6-6"/></svg></div>
      </div>
      <div className="my-3 flex flex-wrap items-center justify-between gap-2">
       <p aria-live="polite" className="text-xs text-[#806e61] sm:text-sm">{filtered.length?'Menampilkan '+((page-1)*pageSize+1)+'–'+Math.min(page*pageSize,filtered.length)+' dari '+filtered.length+' produk':'Tidak ada produk yang cocok.'}</p>
       <div className="flex items-center gap-2">
        <button type="button" aria-pressed={onlyFavorites} onClick={()=>{setOnlyFavorites(!onlyFavorites);setPage(1)}} className={'flex items-center gap-1 rounded-lg border border-[#dfcdbb] px-2 py-2 text-xs '+(onlyFavorites?'bg-[#96382e] text-white':'bg-[#fcf9f5] text-[#873c29]')}><Heart filled={onlyFavorites}/>Favorit ({favorites.length})</button>
        <div className="flex rounded-lg border border-[#dfcdbb] bg-[#f1e7da] p-0.5" role="group" aria-label="Tampilan katalog">
         {['grid','list'].map(mode=><button key={mode} type="button" aria-label={mode==='grid'?'Tampilan grid':'Tampilan daftar'} title={mode==='grid'?'Grid':'List'} aria-pressed={view===mode} onClick={()=>changeView(mode)} className={'rounded-md p-2 '+(view===mode?'bg-[#96382e] text-white':'text-[#633d2d]')}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">{mode==='grid'?<path d="M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z"/>:<path d="M3 5h2 M8 5h13 M3 12h2 M8 12h13 M3 19h2 M8 19h13"/>}</svg></button>)}
        </div>
       </div>
      </div>
      <div className={view==='grid'?'grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 xl:gap-4':'grid grid-cols-1 gap-3'}>
        {visible.map(p=><article key={p.sku} className={'flex min-w-0 overflow-hidden rounded-xl border border-[#eadfd3] bg-[#fcf9f5] shadow-sm transition-shadow hover:shadow-md '+(view==='grid'?'flex-col':'flex-row items-stretch')}>
          <div className={'relative shrink-0 '+(view==='grid'?'w-full':'w-[36%] max-w-[180px]')}><a href={'/produk/'+p.slug} className="relative block"><img src={p.images[0]} alt={p.seoTitle} width={1080} height={1350} loading="lazy" className="aspect-[4/5] w-full bg-[#f8f5f0] object-contain"/>{view==='grid'&&<span aria-hidden="true" className="pointer-events-none absolute inset-x-2 top-12 text-center text-sm font-semibold leading-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] sm:text-base lg:text-lg">{p.name}</span>}</a>
           <button type="button" aria-pressed={favorites.includes(p.sku)} aria-label={(favorites.includes(p.sku)?'Hapus favorit ':'Tambahkan favorit ')+p.name} onClick={()=>toggleFavorite(p.sku)} className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#fcf9f5] text-[#96382e] shadow-sm"><Heart filled={favorites.includes(p.sku)}/></button>
          </div>
          <div className="flex min-w-0 flex-1 flex-col p-2.5 sm:p-3"><p className="text-[10px] text-[#806e61]">{p.category}<span className="ml-1">· {p.sku}</span></p><h3 className="mt-1 text-sm font-semibold sm:text-base"><a href={'/produk/'+p.slug}>{p.name}</a></h3><p className="mt-1 text-sm font-bold text-[#96382e] sm:text-lg">{formatPrice(p.price)}</p>{view==='list'&&<p className="mt-2 hidden text-sm text-[#66564b] sm:block">{p.seoTitle}</p>}<div className="mt-auto pt-3"><a href={'/produk/'+p.slug} className="block rounded-lg border border-[#96382e] px-2 py-2 text-center text-xs font-semibold text-[#873c29] hover:bg-[#96382e] hover:text-white">Lihat Detail →</a></div></div>
        </article>)}
      </div>
      {!filtered.length&&<button className="mt-3 underline" onClick={()=>{setQuery('');setOnlyFavorites(false);setPage(1);if(category)choose('')}}>Tampilkan semua produk</button>}
      {pages>1&&<nav aria-label="Halaman katalog" className="mt-8 flex flex-wrap items-center justify-center gap-2"><button aria-label="Halaman sebelumnya" disabled={page===1} onClick={()=>go(page-1)} className="rounded border px-3 py-2 disabled:opacity-40">‹</button>{pageNumbers.map((n,i)=><span key={n} className="flex items-center gap-2">{i>0&&n-pageNumbers[i-1]>1&&<span>…</span>}<a href={pageUrl(n)} aria-current={page===n?'page':undefined} onClick={e=>{if(localFilter){e.preventDefault();go(n)}}} className={'rounded border px-3 py-2 '+(page===n?'bg-[#96382e] text-white':'bg-white')}>{n}</a></span>)}<button aria-label="Halaman berikutnya" disabled={page===pages} onClick={()=>go(page+1)} className="rounded border px-3 py-2 disabled:opacity-40">›</button></nav>}
    </section>
  </div>
}
