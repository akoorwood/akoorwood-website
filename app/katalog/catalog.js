'use client'
import { useState } from 'react'
import { products, formatPrice } from '../../lib/products'

import { categories, categoryUrl } from '../../lib/catalog-seo'
const pageSize = 10

export default function Catalog({initialCategory='',initialPage=1}) {
  const category = initialCategory
  const [query,setQuery] = useState('')
  const [sort,setSort] = useState('default')
  const [page,setPage] = useState(initialPage)
  const [showFilters,setShowFilters] = useState(false)
  const filtered = products.filter(p => (!category || p.category === category) && [p.name,p.sku,p.seoTitle,p.category].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  if(sort==='low') filtered.sort((a,b)=>a.price-b.price)
  if(sort==='high') filtered.sort((a,b)=>b.price-a.price)
  if(sort==='name') filtered.sort((a,b)=>a.name.localeCompare(b.name,'id'))
  const pages = Math.max(1,Math.ceil(filtered.length/pageSize))
  const visible = filtered.slice((page-1)*pageSize,page*pageSize)
  const choose = c => {window.location.assign(categoryUrl(c))}
  const pageUrl = n => categoryUrl(category)+(n>1?'?page='+n:'')
  const localFilter = Boolean(query.trim()||sort!=='default')
  const go = n => {if(!localFilter){window.location.assign(pageUrl(n));return}setPage(n);document.getElementById('catalog-results')?.scrollIntoView({block:'start'})}
  const pageNumbers = Array.from({length:pages},(_,i)=>i+1).filter(n=>n===1||n===pages||Math.abs(n-page)<=1)
  return <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8">
    <button type="button" aria-expanded={showFilters} aria-controls="catalog-categories" onClick={()=>setShowFilters(!showFilters)} className="rounded-lg border border-[#dfcdbb] bg-white px-4 py-3 text-left font-medium lg:hidden">Kategori: {category||'Semua Produk'} <span className="float-right">{showFilters?'−':'+'}</span></button>
    <aside id="catalog-categories" className={(showFilters?'block':'hidden')+' rounded-xl border border-[#eadfd3] bg-white p-4 lg:block'}>
      <h2 className="mb-4 font-semibold">Kategori</h2>
      <div className="space-y-1">{['',...categories].map(c=><a key={c} href={categoryUrl(c)} aria-current={category===c?'page':undefined} className={'flex w-full items-center justify-between gap-2 rounded-lg px-3 py-3 text-left text-sm '+(category===c?'bg-[#96382e] text-white':'hover:bg-[#f5ede3]')}><span>{c||'Semua Produk'}</span><span>{c?products.filter(p=>p.category===c).length:products.length}</span></a>)}</div>
    </aside>
    <section id="catalog-results" className="min-w-0 scroll-mt-28">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input aria-label="Cari produk" type="search" value={query} onChange={e=>{setQuery(e.target.value);setPage(1)}} placeholder="Cari nama produk atau kode..." className="min-w-0 flex-1 rounded-lg border border-[#dfcdbb] bg-white px-4 py-3 text-sm"/>
        <select aria-label="Urutkan produk" value={sort} onChange={e=>{setSort(e.target.value);setPage(1)}} className="rounded-lg border border-[#dfcdbb] bg-white px-3 py-3 text-sm"><option value="default">Urutan katalog</option><option value="low">Harga terendah</option><option value="high">Harga tertinggi</option><option value="name">Nama A–Z</option></select>
      </div>
      <p aria-live="polite" className="my-5 text-sm text-[#806e61]">{filtered.length?'Menampilkan '+((page-1)*pageSize+1)+'–'+Math.min(page*pageSize,filtered.length)+' dari '+filtered.length+' produk':'Tidak ada produk yang cocok.'}</p>
      <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
        {visible.map(p=><article key={p.sku} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#eadfd3] bg-white shadow-sm">
          <a href={'/produk/'+p.slug}><img src={p.images[0]} alt={p.seoTitle} width={1080} height={1350} loading="lazy" className="aspect-[4/5] w-full bg-[#f8f5f0] object-contain"/></a>
          <div className="flex flex-1 flex-col p-3 sm:p-5"><p className="text-xs text-[#806e61]">{p.category}<span className="block">{p.sku}</span></p><h3 className="mt-2 text-base font-semibold sm:text-lg"><a href={'/produk/'+p.slug}>{p.name}</a></h3><p className="mt-2 text-sm font-semibold text-[#6f392b] sm:text-lg">{formatPrice(p.price)}</p><div className="mt-auto pt-4"><a href={'/produk/'+p.slug} className="block rounded-lg bg-[#bd101b] px-2 py-2.5 text-center text-xs font-semibold text-white hover:bg-[#a30c16] sm:text-sm">Lihat Detail</a></div></div>
        </article>)}
      </div>
      {!filtered.length&&<button className="mt-3 underline" onClick={()=>{setQuery('');choose('')}}>Tampilkan semua produk</button>}
      {pages>1&&<nav aria-label="Halaman katalog" className="mt-8 flex flex-wrap items-center justify-center gap-2"><button aria-label="Halaman sebelumnya" disabled={page===1} onClick={()=>go(page-1)} className="rounded border px-3 py-2 disabled:opacity-40">‹</button>{pageNumbers.map((n,i)=><span key={n} className="flex items-center gap-2">{i>0&&n-pageNumbers[i-1]>1&&<span>…</span>}<a href={pageUrl(n)} aria-current={page===n?'page':undefined} onClick={e=>{if(localFilter){e.preventDefault();go(n)}}} className={'rounded border px-3 py-2 '+(page===n?'bg-[#96382e] text-white':'bg-white')}>{n}</a></span>)}<button aria-label="Halaman berikutnya" disabled={page===pages} onClick={()=>go(page+1)} className="rounded border px-3 py-2 disabled:opacity-40">›</button></nav>}
    </section>
  </div>
}
