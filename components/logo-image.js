import logo from '../lib/responsive-logo.generated.json'
import ImageView from './image-view'
export default function LogoImage(props) {
  return <ImageView {...props} entry={logo}/>
}
