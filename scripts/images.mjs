// images-src/*.png → public/img/<vardas>-<plotis>.webp ir app/duomenys/nuotraukos.json (matmenys ir paspaudimo vietos iš images-src/zymos.json)
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { availableParallelism } from 'node:os'
import { parse } from 'node:path'
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads'
import sharp from 'sharp'
import { turkio } from './turkio.mjs'

const WIDTHS = [640, 1280]
// Spalvų pasirinkimo langas (jame pažymėta „Mėlyna“) ir įmonių tinklapiai („s-“) rodomi tokie, kokie yra; „t-“ – jau turkio
const NEDAZYTI = /^(i-isvaizda-|imone-4$|lemara$|s-|t-)/
const zymos = existsSync('images-src/zymos.json') ? JSON.parse(readFileSync('images-src/zymos.json', 'utf8')) : {}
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
const paruosti = async (file) => {
  const { name } = parse(file)
  const saltinis = `images-src/${file}`
  const { width, height } = await sharp(saltinis).metadata()
  const vaizdas = NEDAZYTI.test(name) ? saltinis : await turkio(saltinis)
  const widths = await irasyti(name, () => sharp(vaizdas), width)
  const zyma = zymos[name]
  const out = { [name]: { width, height, widths, ...(zyma?.marks.length ? { marks: zyma.marks, laukas: zyma.kind === 'field' } : {}) } }
  const langas = name.startsWith('t-') ? null : await langoVieta(saltinis)
  if (langas) out[`${name}-langas`] = { width: langas.width, height: langas.height, widths: await irasyti(`${name}-langas`, () => sharp(vaizdas).extract(langas), langas.width), langas: true }
  return out
}

if (isMainThread) {
  const files = readdirSync('images-src').filter((name) => name.endsWith('.png')).sort()
  rmSync('public/img', { recursive: true, force: true })
  mkdirSync('public/img', { recursive: true })
  const eile = new Int32Array(new SharedArrayBuffer(4))
  const gauta = new Map()
  await Promise.all(Array.from({ length: Math.min(files.length, availableParallelism()) }, () => new Promise((resolve, reject) => {
    const worker = new Worker(new URL(import.meta.url), { workerData: { files, eile } })
    worker.on('message', ([file, out]) => gauta.set(file, out)).on('error', reject).on('exit', (code) => (code ? reject(new Error(`Nepavyko: ${code}`)) : resolve()))
  })))
  const out = Object.assign({}, ...files.map((file) => gauta.get(file)))
  await sharp(await turkio('images-src/m-projektas.png')).resize({ width: 1200, height: 630, fit: 'cover', position: 'top' }).jpeg({ quality: 84 }).toFile('public/img/dalintis.jpg')
  writeFileSync('app/duomenys/nuotraukos.json', JSON.stringify(out) + '\n')
  console.log(`Paruošta: ${Object.keys(out).length}`)
} else {
  sharp.concurrency(1)
  const { files, eile } = workerData
  for (let n; (n = Atomics.add(eile, 0, 1)) < files.length;) parentPort.postMessage([files[n], await paruosti(files[n])])
}
