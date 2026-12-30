// images-src/*.png → public/img/<vardas>-<plotis>.webp ir app/duomenys/nuotraukos.json (matmenys ir paspaudimo vietos iš images-src/zymos.json)
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { parse } from 'node:path'
import sharp from 'sharp'

const WIDTHS = [640, 1280]
const zymos = existsSync('images-src/zymos.json') ? JSON.parse(readFileSync('images-src/zymos.json', 'utf8')) : {}
rmSync('public/img', { recursive: true, force: true })
mkdirSync('public/img', { recursive: true })
// Atidarytas langas užtamsintame puslapyje: jo vieta, kad kortelėse būtų galima rodyti tik jį. Neužtamsintam – null
const langoVieta = async (file) => {
  const { data, info: { width: w, height: h } } = await sharp(file).greyscale().raw().toBuffer({ resolveWithObject: true })
  for (let y = 4; y < h; y += 8) if (Math.max(data[y * w + 8], data[y * w + w - 9]) > 214) return null
  let [x1, x2, y1, y2] = [w, 0, h, 0]
  for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) if (data[y * w + x] > 228) [x1, x2, y1, y2] = [Math.min(x1, x), Math.max(x2, x), Math.min(y1, y), Math.max(y2, y)]
  return { left: x1 + 2, top: y1 + 2, width: x2 - x1 - 4, height: y2 - y1 - 4 }
}
const irasyti = async (name, vaizdas, width) => {
  const widths = [...WIDTHS.filter((w) => w < width), Math.min(width, 2560)]
  for (const w of widths) await vaizdas().resize({ width: w }).webp({ quality: 78, effort: 6 }).toFile(`public/img/${name}-${w}.webp`)
  return widths
}
const out = {}
for (const file of readdirSync('images-src').filter((name) => name.endsWith('.png')).sort()) {
  const { name } = parse(file)
  const kelias = `images-src/${file}`
  const { width, height } = await sharp(kelias).metadata()
  const widths = await irasyti(name, () => sharp(kelias), width)
  const zyma = zymos[name]
  out[name] = { width, height, widths, ...(zyma?.marks.length ? { marks: zyma.marks, laukas: zyma.kind === 'field' } : {}) }
  const langas = await langoVieta(kelias)
  if (langas) out[`${name}-langas`] = { width: langas.width, height: langas.height, widths: await irasyti(`${name}-langas`, () => sharp(kelias).extract(langas), langas.width), langas: true }
}
await sharp('images-src/m-projektas.png').resize({ width: 1200, height: 630, fit: 'cover', position: 'top' }).jpeg({ quality: 84 }).toFile('public/img/dalintis.jpg')
writeFileSync('app/duomenys/nuotraukos.json', JSON.stringify(out) + '\n')
console.log(`Paruošta: ${Object.keys(out).length}`)
