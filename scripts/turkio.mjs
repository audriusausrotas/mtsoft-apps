// Sistemos mėlyna (#1d4ed8) nuotraukose → turkio (#0f766e). Būsenų, RAL ir kitos spalvos lieka
import sharp from 'sharp'

// Šviesiam fonui (k < 0) – sodresnis atspalvis, kaip tikroje turkio temoje
const maisyti = (r, b) => {
  const a = (r - b) / 187
  const k = b - a * 39
  return k < 0 ? [a * 240 - k * 2, a * 137 + k * 2.4, a * 145 + k * 1.35] : [a * 240 + k, a * 137 + k, a * 145 + k]
}
// r, g, b – kiek trūksta iki balto. Lankstinio žymeklis (#155dfc) sodrus, bet be b dalies – jis programoje visada mėlynas
const melyna = (r, g, b) => r - b >= 8 && g >= r * 0.66 && g <= r * 0.92 && b <= r * 0.45 && (r < 150 || b > r * 0.1)

export const turkio = async (kelias) => {
  const { data, info: { width, height, channels } } = await sharp(kelias).toColourspace('srgb').raw().toBuffer({ resolveWithObject: true })
  // Atidarius langą, puslapis už jo užtamsintas: jo „balta“ matoma kairiajame krašte (viršuje – balta juosta, žemiau – #f0f0f0 fonas)
  const krastas = (y) => { const v = data[(y * width + 6) * channels]; return v > 100 && v < 175 ? v : 0 }
  const balta = krastas(6) || (Math.max(krastas(height >> 1), krastas(height - 6)) * 255) / 240
  const sodru = new Uint8Array(width * height)
  const rasyti = (i, d, w = 255) => { for (let c = 0; c < 3; c++) data[i + c] = Math.max(0, Math.min(255, Math.round(((255 - d[c]) * w) / 255))) }
  for (let p = 0, i = 0; p < sodru.length; p++, i += channels) {
    const [r, g, b] = [255 - data[i], 255 - data[i + 1], 255 - data[i + 2]]
    if (melyna(r, g, b)) {
      rasyti(i, maisyti(r, b))
      sodru[p] = r - b > 60 ? 1 : 2
    } else if (balta) {
      const [x, y, z] = [r, g, b].map((v) => 255 - ((255 - v) * 255) / balta)
      if (z > -8 && melyna(x, y, Math.max(0, z))) rasyti(i, maisyti(x, Math.max(0, z)), balta)
    }
  }
  // Spalvoto teksto kraštai: ekrano šriftas kiekvieną spalvą glotnina atskirai
  for (let p = 3, i = 3 * channels; p < sodru.length - 3; p++, i += channels) {
    if (sodru[p]) continue
    const [r, g, b] = [255 - data[i], 255 - data[i + 1], 255 - data[i + 2]]
    if (b > 48 || r + g < 60 || b > Math.max(r, g) * 0.35) continue // pilki ir rausvi kraštai šalia – ne tekstas
    if (sodru[p - 1] === 1 || sodru[p + 1] === 1 || sodru[p - 2] === 1 || sodru[p + 2] === 1 || sodru[p - 3] === 1 || sodru[p + 3] === 1) rasyti(i, [r * 1.062, g * 0.774, b * 3.72])
  }
  return sharp(data, { raw: { width, height, channels } }).png({ compressionLevel: 0 }).toBuffer()
}
