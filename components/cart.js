'use client'
import ResponsiveImage from './product-cover-image'
import {useState,useEffect} from 'react'
import {products,formatPrice} from '../lib/products'
import {useFavorites} from './favorites'
import WhatsAppIcon from './whatsapp-icon'
const key='akoor-cart-v1'
function read(){try{const x=JSON.parse(localStorage.getItem(key)||'{}');return Object.fromEntries(products.filter(p=>Number.isInteger(x?.[p.sku])&&x[p.sku]>0).map(p=>[p.sku,Math.min(9999,x[p.sku])]))}catch{return {}}}
function save(x){try{localStorage.setItem(key,JSON.stringify(x));window.dispatchEvent(new Event('akoor-cart'));return true}catch{return false}}
function useCart(){const [cart,setCart]=useState({});useEffect(()=>{const sync=()=>setCart(read());sync();window.addEventListener('akoor-cart',sync);window.addEventListener('storage',sync);return()=>{window.removeEventListener('akoor-cart',sync);window.removeEventListener('storage',sync)}},[]);return cart}
const wa=text=>'https://wa.me/6281226162778?text='+encodeURIComponent(text)
export function CartIcon(){const cart=useCart();const count=Object.values(cart).reduce((a,b)=>a+b,0);return <a href="/keranjang" aria-label={'Keranjang, '+count+' unit'} title="Keranjang penawaran" className="relative flex h-10 shrink-0 items-center gap-2 rounded-lg p-2 text-[#394743] hover:bg-[#f4f6f5]"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M2 3h3l3 13h12l2-10H6"/><circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/></svg><span className="hidden text-sm font-medium xl:inline">Keranjang</span>{count>0&&<span className="absolute -right-1 -top-1 rounded-full bg-[#bd101b] px-1.5 text-xs text-white">{count}</span>}</a>}
function OrderIcon({type,filled=false}){const paths={cart:'M2 3h3l3 13h12l2-10H6 M9 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2 M19 20a1 1 0 1 0 0 2 1 1 0 0 0 0-2',heart:'M12 21S2 15 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 13-10 13z',whatsapp:'M12 2.5a9.5 9.5 0 0 0-8.2 14.3L2.5 21.5l4.8-1.3A9.5 9.5 0 1 0 12 2.5Z M8.1 6.8c-.5-.2-1.5.6-1.5 2 0 3.5 4.9 8.4 8.4 8.4 1.4 0 2.2-1 2-1.5l-2.8-1.5c-.4-.2-.7 0-1.3.9-1.9-.8-3.4-2.3-4.2-4.2.9-.6 1.1-.9.9-1.3Z'};return <svg aria-hidden="true" viewBox="0 0 24 24" fill={filled?'currentColor':'none'} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0"><path d={paths[type]}/></svg>}
export function ProductOrder({product:p}){
 const [qty,setQty]=useState(1);
 const [status,setStatus]=useState('');
 const [favorites,toggleFavorite]=useFavorites();
 const saved=favorites.includes(p.sku);
 const secondaryClass="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#f4f6f5] px-3 py-3 text-sm font-medium text-[#394743] transition-colors hover:bg-[#e5e9e7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32] motion-reduce:transition-none";
 return <div className="mt-4 space-y-2.5 border-t border-[#e4e8e6] pt-3">
  <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-2">
   <div className="space-y-1.5">
    <label htmlFor="qty" className="block text-xs font-medium text-[#596761]">Jumlah</label>
    <div className="flex items-center overflow-hidden rounded-lg border border-[#e4e8e6]">
     <button type="button" aria-label="Kurangi jumlah" disabled={qty<=1} onClick={()=>setQty(q=>Math.max(1,q-1))} className="h-11 min-w-[44px] px-3 text-lg hover:bg-[#f4f6f5] disabled:opacity-40">−</button>
     <input id="qty" type="number" min="1" max="9999" value={qty} onChange={e=>setQty(Math.max(1,Math.min(9999,Math.floor(Number(e.target.value)||1))))} className="h-11 w-12 bg-transparent text-center tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"/>
     <button type="button" aria-label="Tambah jumlah" disabled={qty>=9999} onClick={()=>setQty(q=>Math.min(9999,q+1))} className="h-11 min-w-[44px] px-3 text-lg hover:bg-[#f4f6f5] disabled:opacity-40">+</button>
    </div>
   </div>
   <div className="min-w-[150px] flex-1 space-y-1.5 text-right" aria-live="polite">
    <span className="block text-xs font-medium text-[#596761]">Subtotal</span>
    <strong className="flex min-h-11 items-center justify-end text-lg font-bold tabular-nums sm:text-xl"><span className="min-w-0 break-words">{formatPrice(p.price*qty)}</span></strong>
   </div>
  </div>
  <button type="button" aria-label="Tambah ke Keranjang" onClick={()=>{const c=read();c[p.sku]=Math.min(9999,(c[p.sku]||0)+qty);setStatus(save(c)?'Produk ditambahkan ke keranjang.':'Penyimpanan browser tidak tersedia. Gunakan WhatsApp.')}} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#a33b32] px-5 py-3 font-semibold text-white transition-colors hover:bg-[#873027] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32] motion-reduce:transition-none"><OrderIcon type="cart"/>Tambah ke Keranjang</button>
  {status&&<p role="status" className="text-sm">{status} <a className="underline" href="/keranjang">Lihat keranjang</a></p>}
  <div className="grid grid-cols-2 gap-3">
   <a href={wa('Halo Admin Akoor Wood, saya ingin bertanya tentang '+p.name+' ('+p.sku+'), '+qty+' unit.')} target="_blank" rel="noopener noreferrer" aria-label="Tanya Produk" className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#a33b32] bg-white px-3 py-3 text-sm font-semibold text-[#a33b32] transition-colors hover:bg-[#faf1ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a33b32] motion-reduce:transition-none"><OrderIcon type="whatsapp"/>Tanya Produk</a>
   <button type="button" aria-label="Simpan produk" aria-pressed={saved} onClick={()=>{if(!toggleFavorite(p.sku))setStatus('Penyimpanan browser tidak tersedia.')}} className={secondaryClass}><span className={saved?'text-[#a33b32]':''}><OrderIcon type="heart" filled={saved}/></span>{saved?'Tersimpan':'Simpan'}</button>
  </div>
 </div>
}
function CartActionIcon({type,className="h-5 w-5 shrink-0"}) {
 const paths={back:'M19 12H5m6-6-6 6 6 6',trash:'M4 7h16m-10-3h4l1 3M6 7l1 13h10l1-13M10 11v5m4-5v5',minus:'M6 12h12',plus:'M6 12h12m-6-6v12',note:'M7 3h7l5 5v13H5V3h2zm7 0v6h5M9 13h6m-6 4h6'};
 return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={paths[type]}/></svg>
}
export function CartPage(){
 const cart=useCart();
 const [note,setNote]=useState('');
 const [error,setError]=useState('');
 const items=products.filter(p=>cart[p.sku]);
 const units=items.reduce((s,p)=>s+cart[p.sku],0);
 const total=items.reduce((s,p)=>s+p.price*cart[p.sku],0);
 function change(sku,q){const c=read();if(q<=0)delete c[sku];else c[sku]=Math.min(9999,q);setError(save(c)?'':'Gagal menyimpan perubahan.')}
 const message=['Halo Admin Akoor Wood, saya ingin meminta penawaran:',...items.map(p=>p.name+' ('+p.sku+') — '+cart[p.sku]+' unit — '+formatPrice(p.price*cart[p.sku])),'Total estimasi: '+formatPrice(total),note?'Catatan: '+note:'','Mohon konfirmasi harga akhir, ketersediaan dan pengiriman.'].filter(Boolean).join('\n');
 return <div className="mx-auto max-w-[1200px] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
  <div className="mb-6 flex flex-wrap items-center justify-between gap-x-5 gap-y-4 sm:mb-8">
   <div><h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Keranjang Penawaran</h1><p className="mt-2 text-sm text-[#65726c]">{items.length} produk · {units} unit</p></div>
   <a href="/katalog" className="inline-flex items-center gap-2 rounded-full border border-[#e4e8e6] bg-white px-4 py-2.5 text-sm font-semibold transition hover:border-[#a33b32] hover:text-[#a33b32]"><CartActionIcon type="back" className="h-4 w-4 shrink-0"/> Lanjut pilih produk</a>
  </div>
  {error&&<p role="alert" className="mb-4 rounded-lg border border-[#e4e8e6] bg-white p-3 text-sm text-[#a33b32]">{error}</p>}
  {items.length===0?<div className="rounded-2xl border border-[#e4e8e6] bg-white px-6 py-16 text-center">
    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#edf1ef]"><OrderIcon type="cart"/></div>
    <h2 className="text-xl font-semibold">Keranjang masih kosong</h2>
    <p className="mt-2 text-sm text-[#65726c]">Pilih furnitur yang Anda inginkan dari katalog.</p>
    <a href="/katalog" className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#a33b32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#873027]">Jelajahi Katalog</a>
   </div>:<div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px] xl:grid-cols-[minmax(0,1fr)_400px] xl:gap-8">
    <section aria-label="Daftar produk" className="min-w-0 overflow-hidden rounded-2xl border border-[#e4e8e6] bg-white">
     <div className="flex items-center justify-between border-b border-[#e4e8e6] px-4 py-4 sm:px-6"><h2 className="font-semibold">Produk pilihan</h2><span className="hidden text-xs font-medium text-[#65726c] sm:block">Subtotal</span></div>
     <div className="divide-y divide-[#e4e8e6]">{items.map(p=><article key={p.sku} className="grid grid-cols-[80px_minmax(0,1fr)] gap-x-3 gap-y-3 p-4 sm:grid-cols-[112px_minmax(0,1fr)_auto] sm:gap-x-5 sm:p-6">
      <a href={'/produk/'+p.slug} aria-label={p.name} className="block self-start overflow-hidden rounded-lg bg-[#f4f6f5]"><ResponsiveImage sizes="(min-width: 640px) 112px, 80px" src={p.images[0]} alt={p.name} className="aspect-[4/5] w-full object-cover"/></a>
      <div className="min-w-0 self-center">
       <a href={'/produk/'+p.slug} className="font-semibold leading-snug hover:text-[#a33b32] sm:text-lg">{p.name}</a>
       <p className="mt-1 text-xs text-[#65726c]">{p.sku}</p>
       <p className="mt-2 text-sm text-[#57645f]">{formatPrice(p.price)} / unit</p>
       <div className="mt-3 flex flex-wrap items-center gap-2.5 sm:gap-4">
        <div className="inline-flex items-center overflow-hidden rounded-full border border-[#e4e8e6]">
         <button type="button" aria-label={'Kurangi jumlah '+p.name} disabled={cart[p.sku]<=1} onClick={()=>change(p.sku,cart[p.sku]-1)} className="flex h-9 w-9 items-center justify-center transition hover:bg-[#edf1ef] disabled:opacity-40"><CartActionIcon type="minus" className="h-4 w-4"/></button>
         <span aria-label="Jumlah unit" className="min-w-[2rem] px-1 text-center text-sm font-medium tabular-nums">{cart[p.sku]}</span>
         <button type="button" aria-label={'Tambah jumlah '+p.name} disabled={cart[p.sku]>=9999} onClick={()=>change(p.sku,cart[p.sku]+1)} className="flex h-9 w-9 items-center justify-center transition hover:bg-[#edf1ef] disabled:opacity-40"><CartActionIcon type="plus" className="h-4 w-4"/></button>
        </div>
        <button type="button" aria-label={'Hapus '+p.name} onClick={()=>change(p.sku,0)} className="inline-flex h-9 items-center gap-1.5 rounded-full px-2 text-sm text-[#65726c] transition hover:bg-[#f4f6f5] hover:text-[#a33b32]"><CartActionIcon type="trash" className="h-4 w-4 shrink-0"/><span>Hapus</span></button>
       </div>
      </div>
      <div className="col-span-2 flex items-center justify-between border-t border-[#e4e8e6] pt-3 sm:col-span-1 sm:block sm:self-center sm:border-0 sm:pt-0 sm:text-right"><span className="text-xs text-[#65726c] sm:hidden">Subtotal</span><strong className="whitespace-nowrap text-base font-semibold tabular-nums">{formatPrice(p.price*cart[p.sku])}</strong></div>
     </article>)}</div>
    </section>
    <aside className="rounded-2xl border border-[#e4e8e6] bg-white p-5 sm:p-6 lg:sticky lg:top-36">
     <h2 className="text-xl font-semibold tracking-tight">Ringkasan Penawaran</h2>
     <div className="mt-5 flex items-center justify-between gap-4 text-sm text-[#57645f]"><span>Jenis produk</span><span className="font-medium">{items.length} produk</span></div>
     <div className="mt-3 flex items-center justify-between gap-4 text-sm text-[#57645f]"><span>Total jumlah</span><span className="font-medium">{units} unit</span></div>
     <div className="mt-5 border-t border-[#e4e8e6] pt-5" aria-live="polite"><p className="text-sm font-medium text-[#57645f]">Total estimasi</p><p className="mt-1 break-words text-2xl font-bold tracking-tight tabular-nums sm:text-3xl">{formatPrice(total)}</p></div>
     <label htmlFor="note" className="mt-6 flex items-center gap-2 text-sm font-semibold"><CartActionIcon type="note" className="h-4 w-4 shrink-0"/> Catatan kebutuhan <span className="font-normal text-[#65726c]">(opsional)</span></label>
     <textarea id="note" maxLength={500} value={note} onChange={e=>setNote(e.target.value)} placeholder="Warna finishing, ukuran custom, lokasi pengiriman..." className="mt-2 w-full rounded-xl border border-[#e4e8e6] bg-[#f7f8f7] p-3 text-sm leading-relaxed outline-none focus:border-[#a33b32]" rows={3}/>
     <a href={wa(message)} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#a33b32] px-4 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-[#873027]"><WhatsAppIcon/> Minta Penawaran via WhatsApp</a>
     <p className="mt-4 text-xs leading-relaxed text-[#65726c]">Harga akhir dan biaya pengiriman dikonfirmasi admin. Tidak ada pembayaran online.</p>
    </aside>
   </div>}
 </div>
}
