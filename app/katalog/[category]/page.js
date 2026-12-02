import { notFound } from 'next/navigation'
import { categories, categorySlug, categoryUrl, categorySeo } from '../../../lib/catalog-seo'
import CatalogLayout, { seoMetadata, resolvePage } from '../catalog-layout'
const find = slug => categories.find(c=>categorySlug(c)===slug)
export function generateStaticParams(){return categories.map(c=>({category:categorySlug(c)}))}
export function generateMetadata({params,searchParams}){
 const c=find(params.category)
 if(!c) notFound()
 return seoMetadata(categorySeo(c),categoryUrl(c),resolvePage(searchParams?.page,c))
}
export default function CategoryPage({params,searchParams}){
 const c=find(params.category)
 if(!c) notFound()
 return <CatalogLayout seo={categorySeo(c)} category={c} page={resolvePage(searchParams?.page,c)}/>
}
