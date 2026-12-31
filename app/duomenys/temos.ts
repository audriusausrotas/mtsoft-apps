// Instrukcijų temos – pagal programos langus. Punktas – instrukcijos id.
import { instrukcijos, type Instrukcija } from './instrukcijos'

export interface Tema {
  id: string
  title: string
  trumpai: string
  img: string
  dalys: { title: string; punktai: string[] }[]
}

export const temos: Tema[] = [
  {
    id: 'paskyra', title: 'Prisijungimas ir paskyra', trumpai: 'Slaptažodis, savo paštas, pranešimai ir telefonas.', img: 'i-paskyra-2',
    dalys: [
      { title: 'Prisijungimas', punktai: ['prisijungti'] },
      { title: 'Jūsų paskyra', punktai: ['paskyra', 'pastas', 'pranesimai', 'programele'] },
    ],
  },
  {
    id: 'nustatymai', title: 'Nustatymai', trumpai: 'Įmonė, vartotojai, kainos, dokumentai ir gamyba.', img: 'i-imone-1',
    dalys: [
      { title: 'Įmonė', punktai: ['imone', 'isvaizda', 'vienetai', 'pagalba'] },
      { title: 'Vartotojai', punktai: ['darbuotojas', 'teises', 'saugumas'] },
      { title: 'Skaičiuoklė', punktai: ['nauja-tvora', 'skardos', 'vartu-kainos', 'automatikos-nustatymai', 'skaiciuokles-prekes', 'pasirinkimai', 'zaliuziu-nustatymai', 'saules-nustatymai'] },
      { title: 'Dokumentai, grafikas ir gamyba', punktai: ['sutarciu-nustatymai', 'saskaitu-numeriai', 'garantijos-terminas', 'grafiko-stulpeliai', 'vartu-breziniu-nustatymai', 'tvoros-taisykles', 'mtsoft', 'partneriai'] },
    ],
  },
  {
    id: 'projektai', title: 'Projektai ir sąmatos', trumpai: 'Projektų sąrašas, tvoros, vartai ir visa skaičiuoklė.', img: 'i-kortele-1',
    dalys: [
      { title: 'Projektų sąrašas', punktai: ['rasti', 'kortele'] },
      { title: 'Nauja sąmata', punktai: ['samata', 'vartai-samata', 'nuolaida', 'tvoralente', 'sukos', 'zaliuzes', 'saule', 'lazeris', 'bosch'] },
      { title: 'Sąmatos keitimas', punktai: ['redaguoti', 'versijos-projekto'] },
    ],
  },
  {
    id: 'projektas', title: 'Projekto valdymas', trumpai: 'Visi mygtukai projekto viduje: nuo pasiūlymo iki garantijos.', img: 'i-avansas-1',
    dalys: [
      { title: 'Pasiūlymas ir eiga', punktai: ['siusti', 'klientas', 'busenos', 'statusas', 'avansas', 'komentarai', 'uzrasine'] },
      { title: 'Dokumentai', punktai: ['sutartis', 'saskaita', 'aktas', 'garantija', 'vartai', 'vartai-ranka', 'dokumentas-keisti', 'pvm-anuliuoti'] },
      { title: 'Užsakymai', punktai: ['medziagos', 'tvoru-uzsakymas', 'papildoma-tvora', 'vartu-uzpildas', 'vartu-gamintojas', 'tiekejo-uzsakymai'] },
      { title: 'Pabaiga', punktai: ['pridavimas', 'buhalterei', 'archyvas'] },
    ],
  },
  {
    id: 'grafikas', title: 'Grafikas ir montavimas', trumpai: 'Darbų planavimas brigadoms ir montuotojo telefonas.', img: 'i-grafikas-1',
    dalys: [
      { title: 'Grafikas', punktai: ['grafikas', 'grafiko-komentarai', 'grafiko-darbai'] },
      { title: 'Montavimas', punktai: ['montuotojas'] },
    ],
  },
  {
    id: 'gamyba', title: 'Gamyba', trumpai: 'Tvoros, vartai, staklės, lipdukai ir išvežimas.', img: 'cechas-3',
    dalys: [
      { title: 'Tvoros', punktai: ['tvoros', 'gamybos-zymejimas', 'tvoros-tarpas', 'tvoros-isvezti', 'tvoros-perskaiciuoti', 'tvoros-be-projekto'] },
      { title: 'Vartai', punktai: ['vartai-gamyba', 'gamybos-darbuotojas'] },
      { title: 'Lankstiniai ir ekranas', punktai: ['lankstinys', 'ekranas'] },
    ],
  },
  {
    id: 'ataskaitos', title: 'Ataskaitos', trumpai: 'Pelnas, gamyba, skarda, KPI ir bonusai.', img: 'ataskaitos-1',
    dalys: [
      { title: 'Projektai ir skarda', punktai: ['pelnas', 'skarda'] },
      { title: 'Gamyba', punktai: ['gamybos-ataskaita', 'prisijungimai'] },
      { title: 'KPI ir bonusai', punktai: ['kpi-nustatymai', 'kpi-kasdien', 'pajegumas', 'menesis'] },
    ],
  },
  {
    id: 'uzklausos', title: 'Užklausos ir chatas', trumpai: 'Klientų užklausos, DI atsakymai, „Facebook“ ir žinutės kolegoms.', img: 'ataskaita-3',
    dalys: [
      { title: 'Užklausos', punktai: ['uzklausa', 'kanalu-uzklausos', 'di-atsakymas', 'persiusti-laiska'] },
      { title: 'Kanalų prijungimas', punktai: ['svetaines-forma', 'uzklausu-pastas', 'facebook-prijungti', 'pokalbis-tinklapyje', 'di-ijungti'] },
      { title: '„Facebook“ įrašai', punktai: ['facebook-irasai', 'facebook-nustatymai'] },
      { title: 'Chatas', punktai: ['pokalbis', 'problema', 'ataskaita'] },
    ],
  },
  {
    id: 'kita', title: 'Klientai, kainos ir sandėlis', trumpai: 'Visa, kas yra meniu „Kita“.', img: 'i-klientai-4',
    dalys: [
      { title: 'Klientai ir dokumentai', punktai: ['klientai', 'pasiulymai', 'dokumentu-sarasai'] },
      { title: 'Kainos ir sandėlis', punktai: ['kainos', 'saules-kainos', 'kainu-puslapis', 'sandelys'] },
    ],
  },
  {
    id: 'tinklapis', title: 'Tinklapis', trumpai: 'Tekstai, puslapiai, straipsniai ir išvaizda.', img: 'tinklapis-2',
    dalys: [
      { title: 'Puslapiai ir straipsniai', punktai: ['tinklapis', 'puslapis', 'puslapis-paslepti', 'straipsnis', 'versijos'] },
      { title: 'Išvaizda ir duomenys', punktai: ['tinklapio-isvaizda', 'tinklapio-duomenys', 'galerija', 'lankytojai'] },
    ],
  },
]

const instrukcija = (id: string): Instrukcija => {
  const item = instrukcijos.find((kita) => kita.id === id)
  if (!item) throw new Error(`Temose nurodyta instrukcija, kurios nėra: ${id}`)
  return item
}
export const temuSarasas = temos.map((tema) => {
  const dalys = tema.dalys.map((dalis) => ({ title: dalis.title, punktai: dalis.punktai.map(instrukcija) }))
  return { ...tema, dalys, kiekis: dalys.reduce((n, dalis) => n + dalis.punktai.length, 0) }
})
// Visos instrukcijos iš eilės, kaip jos surikiuotos temose
export const instrukcijuEile = temuSarasas.flatMap((tema) => tema.dalys.flatMap((dalis) => dalis.punktai.map((item) => ({ item, tema }))))
export type TemaSuPunktais = (typeof temuSarasas)[number]
