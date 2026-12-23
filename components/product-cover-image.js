import covers from '../lib/responsive-covers.generated.json'
import ImageView from './image-view'
export default function ProductCoverImage({src,...props}) {
  return <ImageView {...props} src={src} entry={covers[src]}/>
}
