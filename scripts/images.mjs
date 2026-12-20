// Turns every PNG/JPG in screenshots/<project>/ into small WebP files in public/images/<project>/
// and writes their sizes to src/data/images.json. Run it after adding or replacing a screenshot:
//   npm run images
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const WIDTHS = [720, 1600]
const manifest = {}
await rm('public/images', { recursive: true, force: true })

for (const project of (await readdir('screenshots', { withFileTypes: true })).filter((d) => d.isDirectory())) {
  const from = join('screenshots', project.name)
  const to = join('public/images', project.name)
  await mkdir(to, { recursive: true })
  for (const file of (await readdir(from)).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort()) {
    const { name } = parse(file)
    const meta = await sharp(join(from, file)).metadata()
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, meta.width)))]
    for (const w of widths) await sharp(join(from, file)).resize(w).webp({ quality: 82 }).toFile(join(to, `${name}-${w}.webp`))
    const width = widths.at(-1)
    manifest[`${project.name}/${name}`] = { widths, width, height: Math.round((meta.height * width) / meta.width) }
  }
}
await writeFile('src/data/images.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(`${Object.keys(manifest).length} images ready`)
