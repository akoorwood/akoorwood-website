import imageManifest from '../lib/responsive-images.generated.json'

// The master stays available as a fallback/full-resolution candidate.
export default function ResponsiveImage({src, sizes, decoding, ...props}) {
  const entry = imageManifest[src]
  if (!entry || !entry.variants.length) return <img {...props} src={src} decoding={decoding}/>
  const logo = src === '/akoor-logo-transparant.png'
  const candidates = logo ? entry.variants : [...entry.variants, [entry.width, src]]
  const srcSet = candidates.map(([width, url]) => url + ' ' + width + 'w').join(', ')
  const fallback = logo ? (entry.variants.find(([width]) => width >= 160) || entry.variants.at(-1))[1] : src
  return <img {...props} src={fallback} srcSet={srcSet} sizes={sizes || '100vw'} decoding={decoding || (props.loading === 'lazy' ? 'async' : undefined)}/>
}
