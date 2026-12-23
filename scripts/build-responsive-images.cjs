const fs = require('node:fs/promises')
const path = require('node:path')
const crypto = require('node:crypto')
const sharp = require('sharp')

const root = path.resolve(__dirname, '..')
const publicDir = path.join(root, 'public')
const output = path.join(publicDir, '_responsive')
const manifestFile = path.join(root, 'lib', 'responsive-images.generated.json')
const manifest = {}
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
  if (!logo && source.length < 16384) return
  const meta = await sharp(source).metadata()
  if (!meta.width || !meta.height || (meta.pages || 1) > 1 || (meta.orientation && meta.orientation !== 1)) return
  const hash = crypto.createHash('sha256').update('responsive-v1').update(source).digest('hex').slice(0,24)
  const variants = []
  for (const width of logo ? logoWidths : normalWidths) {
    if (width >= meta.width) continue
    const name = hash + '-w' + width + '.webp'
    const buffer = await sharp(source).resize({width, withoutEnlargement:true, kernel:'lanczos3'})
      .webp(logo || meta.hasAlpha ? {lossless:true, effort:4} : {quality:95, smartSubsample:true, effort:4}).toBuffer()
    if (buffer.length >= source.length) continue
    await fs.writeFile(path.join(output, name), buffer)
    variants.push([width, '/_responsive/' + name])
  }
  if (variants.length) manifest[relative] = {width:meta.width,variants}
}

async function main() {
  await fs.mkdir(output, {recursive:true})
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
  await fs.mkdir(path.dirname(manifestFile), {recursive:true})
  await fs.writeFile(manifestFile, JSON.stringify(sorted)+'\n')
  console.log('Responsive images:',Object.keys(sorted).length,'masters,',Object.values(sorted).reduce((n,e)=>n+e.variants.length,0),'variants; original files unchanged.')
}
main().catch(err=>{console.error(err);process.exitCode=1})
