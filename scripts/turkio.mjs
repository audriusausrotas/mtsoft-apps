// Sistemos mėlyna (#1d4ed8) nuotraukose → kita temos spalva (numatytoji – turkio #0f766e). Būsenų, RAL ir kitos spalvos lieka
import { parse } from 'node:path'
import sharp from 'sharp'

// „Projektų“ puslapio nuotraukos – tikromis įmonių spalvomis: [pagrindinė, švelnus fonas]
const IMONES = {
  'p-mtsoft': [[216, 43, 51], [251, 233, 234]],
  'p-svsoft': [[150, 112, 31], [246, 238, 219]],
  'p-vtsoft': [[230, 45, 22], [255, 236, 232]],
  'p-stsoft': [[141, 92, 28], [248, 239, 224]],
  'p-saule': [[40, 87, 128], [228, 238, 245]],
}
// d – kiek spalvai trūksta iki balto; svelni – švelniam fonui (k < 0): sodresnis atspalvis, kaip tikroje temoje
const TURKIO = { d: [240, 137, 145], svelni: [-2, 2.4, 1.35] }
const tema = (vardas) => {
  if (!IMONES[vardas]) return TURKIO
  const [d, fonas] = IMONES[vardas].map((spalva) => spalva.map((v) => 255 - v))
  const a = 23 / 187 // mėlynos temos fonas #e6edfd
  return { d, svelni: d.map((v, c) => (fonas[c] - a * v) / (2 - a * 39)) }
}
const maisyti = ({ d, svelni }, r, b) => {
  const a = (r - b) / 187
  const k = b - a * 39
  return d.map((v, c) => a * v + k * (k < 0 ? svelni[c] : 1))
}
// r, g, b – kiek trūksta iki balto. Lankstinio žymeklis (#155dfc) sodrus, bet be b dalies – jis programoje visada mėlynas
const melyna = (r, g, b) => r - b >= 8 && g >= r * 0.66 && g <= r * 0.92 && b <= r * 0.45 && (r < 150 || b > r * 0.1)

export const turkio = async (kelias) => {
  const spalva = tema(parse(kelias).name)
  const { data, info: { width, height, channels } } = await sharp(kelias).toColourspace('srgb').raw().toBuffer({ resolveWithObject: true })
  // Atidarius langą, puslapis už jo užtamsintas: jo „balta“ matoma kairiajame krašte (viršuje – balta juosta, žemiau – #f0f0f0 fonas)
  const krastas = (y) => { const v = data[(y * width + 6) * channels]; return v > 100 && v < 175 ? v : 0 }
  const balta = krastas(6) || (Math.max(krastas(height >> 1), krastas(height - 6)) * 255) / 240
  const sodru = new Uint8Array(width * height)
  const rasyti = (i, d, w = 255) => { for (let c = 0; c < 3; c++) data[i + c] = Math.max(0, Math.min(255, Math.round(((255 - d[c]) * w) / 255))) }
  for (let p = 0, i = 0; p < sodru.length; p++, i += channels) {
    const [r, g, b] = [255 - data[i], 255 - data[i + 1], 255 - data[i + 2]]
    if (melyna(r, g, b)) {
      rasyti(i, maisyti(spalva, r, b))
      sodru[p] = r - b > 60 ? 1 : 2
    } else if (balta) {
      const [x, y, z] = [r, g, b].map((v) => 255 - ((255 - v) * 255) / balta)
      if (z > -8 && melyna(x, y, Math.max(0, z))) rasyti(i, maisyti(spalva, x, Math.max(0, z)), balta)
    }
  }
  // Spalvoto teksto kraštai: ekrano šriftas kiekvieną spalvą glotnina atskirai
  for (let p = 3, i = 3 * channels; p < sodru.length - 3; p++, i += channels) {
    if (sodru[p]) continue
    const [r, g, b] = [255 - data[i], 255 - data[i + 1], 255 - data[i + 2]]
    if (b > 48 || r + g < 60 || b > Math.max(r, g) * 0.35) continue // pilki ir rausvi kraštai šalia – ne tekstas
    if (sodru[p - 1] === 1 || sodru[p + 1] === 1 || sodru[p - 2] === 1 || sodru[p + 2] === 1 || sodru[p - 3] === 1 || sodru[p + 3] === 1) rasyti(i, [r * spalva.d[0] / 226, g * spalva.d[1] / 177, b * spalva.d[2] / 39])
  }
  return sharp(data, { raw: { width, height, channels } }).png({ compressionLevel: 0 }).toBuffer()
}
