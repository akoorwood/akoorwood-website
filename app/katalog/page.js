import { catalogSeo } from '../../lib/catalog-seo'
import CatalogLayout, { seoMetadata, resolvePage } from './catalog-layout'
export function generateMetadata({searchParams}) {
 return seoMetadata(catalogSeo,'/katalog',resolvePage(searchParams?.page))
}
export default function CatalogPage({searchParams}) {
 return <CatalogLayout seo={catalogSeo} page={resolvePage(searchParams?.page)}/>
}
