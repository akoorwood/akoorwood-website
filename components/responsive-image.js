import imageManifest from '../lib/responsive-images.generated.json'
import ImageView from './image-view'

export default function ResponsiveImage({src,...props}) {
  return <ImageView {...props} src={src} entry={imageManifest[src]}/>
}
