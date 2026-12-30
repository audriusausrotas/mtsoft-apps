const paprastai = (text: string) => text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

/** Ar tekstuose yra visi ieškomi žodžiai (be lietuviškų raidžių skirtumo) */
export const atitinka = (query: string, ...texts: string[]) => {
  const visas = paprastai(texts.join(' '))
  return paprastai(query).split(/\s+/).every((zodis) => visas.includes(zodis))
}

/** 1 žingsnis, 3 žingsniai, 11 žingsnių */
export const kiek = (n: number, vienas: string, keli: string, daug: string) => `${n} ${n % 10 === 0 || (n % 100 > 10 && n % 100 < 20) ? daug : n % 10 === 1 ? vienas : keli}`
