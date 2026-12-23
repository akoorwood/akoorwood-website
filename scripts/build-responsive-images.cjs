const fs = require('node:fs/promises')
const path = require('node:path')
const crypto = require('node:crypto')
const sharp = require('sharp')

const root = path.resolve(__dirname, '..')
const publicDir = path.join(root, 'public')
const output = path.join(publicDir, '_responsive')
const manifestFile = path.join(root, 'lib', 'responsive-images.generated.json')
const manifest = {}
const cacheDir = path.join(root, '.next', 'cache', 'responsive-images-v1')
const sourceInfo = new Map()
const {pathToFileURL} = require('node:url')
const normalWidths = [192, 320, 480, 640, 768, 960, 1280, 1600]
const logoWidths = [64, 96, 128, 160, 192]
sharp.concurrency(2)

async function list(dir) {
  const files = []
  for (const item of await fs.readdir(dir, {withFileTypes:true})) {
    if (item.name === '_responsive') continue
    const filename = path.join(dir, item.name)
    if (item.isDirectory()) files.push(...await list(filename))
    else if (item.isFile() && /\.(webp|png|jpe?g)$/i.test(item.name)) files.push(filename)
  }
  return files
}
async function generate(filename) {
  const relative = '/' + path.relative(publicDir, filename).split(path.sep).join('/')
  const logo = relative === '/akoor-logo-transparant.png'
  const source = await fs.readFile(filename)
  const meta = await sharp(source).metadata()
  sourceInfo.set(relative, {bytes:source.length,width:meta.width,height:meta.height,pages:meta.pages || 1,orientation:meta.orientation || 1})
  if (!logo && source.length < 16384) return
  if (!meta.width || !meta.height || (meta.pages || 1) > 1 || (meta.orientation && meta.orientation !== 1)) return
  const hash = crypto.createHash('sha256').update('responsive-v1').update(source).digest('hex').slice(0,24)
  const variants = []
  for (const width of logo ? logoWidths : normalWidths) {
    if (width >= meta.width) continue
    const name = hash + '-w' + width + '.webp'
    const cached = path.join(cacheDir, name)
    const target = path.join(output, name)
    let bytes
    try {
      bytes = (await fs.stat(cached)).size
    } catch (err) {
      if (err.code !== 'ENOENT') throw err
      const buffer = await sharp(source).resize({width, withoutEnlargement:true, kernel:'lanczos3'})
        .webp(logo || meta.hasAlpha ? {lossless:true, effort:4} : {quality:95, smartSubsample:true, effort:4}).toBuffer()
      bytes = buffer.length
      if (bytes >= source.length) continue
      const temp = cached + '.' + crypto.randomUUID() + '.tmp'
      await fs.writeFile(temp, buffer)
      await fs.rename(temp, cached)
    }
    if (bytes >= source.length) continue
    await fs.copyFile(cached, target)
    variants.push([width, '/_responsive/' + name])
  }
  if (variants.length) manifest[relative] = {width:meta.width,variants}
}

async function main() {
  await fs.mkdir(output, {recursive:true})
  await fs.mkdir(cacheDir, {recursive:true})
  const files = await list(publicDir)
  let next = 0
  await Promise.all(Array.from({length:4}, async () => {
    while (next < files.length) {
      const file = files[next++]
      try { await generate(file) }
      catch (err) { console.warn('Responsive image skipped:',path.relative(publicDir,file),err.message) }
    }
  }))
  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a],[b])=>a.localeCompare(b)))
  if (!sorted['/akoor-logo-transparant.png'] || !sorted['/v3-hero-blue-clean.webp']) throw new Error('Required hero or logo variants missing')
  // Product masters must be local valid raster files; missing or unoptimized
  // heavy covers fail the build before a slow or broken catalog goes live.
  const {products} = await import(pathToFileURL(path.join(root,'lib','products.js')).href)
  const covers = {}
  const errors = []
  for (const product of products) {
    if (!Array.isArray(product.images) || !product.images.length) {
      errors.push(product.sku + ': no product photos'); continue
    }
    for (const [index, src] of product.images.entries()) {
      const info = sourceInfo.get(src)
      if (!info || !info.width || !info.height || info.pages > 1 || info.orientation !== 1) {
        errors.push(product.sku + ': missing/unsupported local photo ' + src); continue
      }
      const record = sorted[src]
      if (info.bytes > 120000 && info.width > 480) {
        const thumb = record?.variants.find(([w])=>w === 320)
        if (!thumb) errors.push(product.sku + ': missing 320px variant for ' + src)
        else {
          const bytes = (await fs.stat(path.join(publicDir, thumb[1].slice(1)))).size
          if (bytes > 120000) errors.push(product.sku + ': thumbnail exceeds 120 KB for ' + src)
        }
      }
      if (index === 0 && record) covers[src] = record
    }
  }
  if (errors.length) throw new Error('Product image validation failed:\n' + errors.join('\n'))
  await fs.mkdir(path.dirname(manifestFile), {recursive:true})
  await fs.writeFile(path.join(root,'lib','responsive-covers.generated.json'), JSON.stringify(covers)+'\n')
  await fs.writeFile(path.join(root,'lib','responsive-logo.generated.json'), JSON.stringify(sorted['/akoor-logo-transparant.png'])+'\n')
  console.log('Product image check passed:',products.length,'products; local masters and thumbnail budgets verified.')
  await fs.writeFile(manifestFile, JSON.stringify(sorted)+'\n')
  console.log('Responsive images:',Object.keys(sorted).length,'masters,',Object.values(sorted).reduce((n,e)=>n+e.variants.length,0),'variants; original files unchanged.')
}
main().catch(err=>{console.error(err);process.exitCode=1})
