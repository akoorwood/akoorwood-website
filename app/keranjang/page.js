import SiteHeader from '../../components/site-header'
import {CartPage} from '../../components/cart'
export const metadata={title:'Keranjang Penawaran',robots:{index:false,follow:true},alternates:{canonical:'/keranjang'}}
export default function Page(){return <main className="min-h-screen bg-[#f8f5f0] text-[#39291f]"><SiteHeader/><CartPage/></main>}
