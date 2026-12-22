'use client'
import { useEffect, useState } from 'react'
import { products } from '../lib/products'
const key='akoor-favorites-v1'
const event='akoor-favorites'
const valid=new Set(products.map(p=>p.sku))
function read(){
 try{
  const data=JSON.parse(localStorage.getItem(key)||'[]')
  const saved=new Set(Array.isArray(data)?data.filter(sku=>valid.has(sku)):[])
  const legacy=products.filter(p=>localStorage.getItem('akoor-saved-'+p.sku)==='1').map(p=>p.sku)
  legacy.forEach(sku=>saved.add(sku))
  if(legacy.length){localStorage.setItem(key,JSON.stringify([...saved]));legacy.forEach(sku=>localStorage.removeItem('akoor-saved-'+sku))}
  return [...saved]
 }catch{return []}
}
export function useFavorites(){
 const [items,setItems]=useState([])
 useEffect(()=>{const sync=()=>setItems(read());sync();window.addEventListener(event,sync);window.addEventListener('storage',sync);return()=>{window.removeEventListener(event,sync);window.removeEventListener('storage',sync)}},[])
 function toggle(sku){
  if(!valid.has(sku))return false
  try{const next=new Set(read());if(next.has(sku))next.delete(sku);else next.add(sku);localStorage.setItem(key,JSON.stringify([...next]));setItems([...next]);window.dispatchEvent(new Event(event));return true}catch{return false}
 }
 return [items,toggle]
}
export function FavoriteButton({sku,name}){
 const [items,toggle]=useFavorites()
 const saved=items.includes(sku)
 return <button type="button" onClick={()=>toggle(sku)} aria-pressed={saved} aria-label={(saved?'Hapus favorit ':'Simpan ke favorit ')+name} className="absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#edf0ee] bg-white text-[#a33b32] shadow-sm hover:bg-[#f9eeec]"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill={saved?'currentColor':'none'} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"><path d="M20.8 8.5c0 4.2-8.8 10.1-8.8 10.1S3.2 12.7 3.2 8.5A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.8 2.3Z"/></svg></button>
}
