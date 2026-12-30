import nuotraukos from '~/duomenys/nuotraukos.json'

export interface NuotraukosInfo {
  width: number
  height: number
  widths: number[]
  marks?: number[][] // [x, y, plotis, aukštis] procentais
  laukas?: boolean // žymimas pildomas laukas, ne mygtukas
  langas?: boolean // iškirptas tik atidarytas langas
}

export const nuotraukosInfo = (name: string) => (nuotraukos as Record<string, NuotraukosInfo>)[name]
export const arTelefonas = (name: string) => {
  const info = nuotraukosInfo(name)
  return !!info && !info.langas && info.height > info.width
}
/** Užtamsinto puslapio vietoje – tik jame atidarytas langas */
export const tikLangas = (name: string) => (nuotraukosInfo(`${name}-langas`) ? `${name}-langas` : name)
