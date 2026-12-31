export interface Projektas {
  id: string
  title: string
  kam: string
  text: string
  faktai: string[]
  technologijos: string
  image?: string
  imageAlt?: string
  telefonai?: { name: string; alt: string }[] // keli telefono langai greta
  nuorodos?: { title: string; url: string; image?: string }[]
}

// Kiekvienas aprašomas vienodai: kam skirta, ką daro ir kuo išsiskiria, faktai, technologijos
export const projektai: Projektas[] = [
  {
    id: 'inosoft',
    title: 'InoSoft',
    kam: 'Gamybos ir montavimo įmonėms',
    text: 'Projektai, sąmatos, dokumentai, grafikas, gamyba ir montavimas – vienoje sistemoje. Kiekviena įmonė turi savo duomenis, išvaizdą ir tik jai reikalingus modulius. Visas sistemas prižiūriu iš vieno valdymo skydo ir iškart matau, ar viskas veikia.',
    faktai: ['41 modulis: nuo užklausos iki garantinio rašto', 'Savas adresas, logotipas ir spalvos', 'Serveriu, atnaujinimais ir kopijomis rūpinuosi aš'],
    technologijos: 'Go, PostgreSQL, Vue, TypeScript, Tailwind CSS',
    image: 'skydas',
    imageAlt: 'Valdymo skydas: šešių įmonių sistemos ir jų būsena',
    nuorodos: [{ title: 'Plačiau apie InoSoft', url: '/inosoft' }],
  },
  {
    id: 'mtsoft',
    title: 'MTSoft',
    kam: 'Tvorų gamybos ir montavimo įmonei',
    text: 'Apima visą kelią: sąmatą, pasiūlymą klientui, gamybą, sandėlį ir montavimo grafiką. Kasdien dirbu su ja pats, todėl nepatogumus pastebiu pirmas.',
    faktai: ['Gamybos darbuotojai prie staklių pažymi, kas pagaminta', 'Gamybos rodikliai: našumas, prastovos, brokas', 'Tvorų užsakymus priima ir iš kitų įmonių sistemų'],
    technologijos: 'Nuxt, Express, TypeScript, MongoDB, Socket.io',
    image: 'p-mtsoft',
    imageAlt: 'Tvoros gamyba: kiek išpjauta ir pagaminta',
  },
  {
    id: 'svsoft',
    title: 'SVSoft',
    kam: 'Skardinimo ir tvorų montavimo įmonei',
    text: 'Sąmatos, pasiūlymai, medžiagų užsakymai ir montavimo grafikas. Išsiskiria tuo, kad tvoros gamintojui užsakomos tiesiai iš projekto: užsakymas su brėžiniais atsiranda MTSoft sistemoje, o jo būsena grįžta atgal.',
    faktai: ['Užsakymų nebereikia perrašyti ir siųsti laiškais', 'Skardos lankstiniai braižomi pačioje sistemoje', 'Klientas pasiūlymą patvirtina internetu'],
    technologijos: 'Nuxt, Express, TypeScript, MongoDB, Socket.io',
    image: 'p-svsoft',
    imageAlt: 'Tvoros užsakymas gamintojui ir jo būsena',
  },
  {
    id: 'vtsoft',
    title: 'VTSoft',
    kam: 'Vartų, tvorų ir automatikos įmonei',
    text: 'Visas projektas valdomas viename lange: sąmata, sutartis, avansas, medžiagos, montavimas, sąskaita ir garantija. Išsiskiria vartų skaičiuokle ir brėžiniais iš tų pačių matmenų.',
    faktai: ['Dokumentai sudaromi ir išsiunčiami iš projekto', 'Vartų brėžinys su pjaustymo sąrašu gamybai', 'Įmonės tinklapis redaguojamas toje pačioje sistemoje'],
    technologijos: 'Go, PostgreSQL, Vue, TypeScript',
    image: 'p-vtsoft',
    imageAlt: 'Projekto langas: klientas, dokumentai ir veiksmai',
  },
  {
    id: 'stsoft',
    title: 'STSoft',
    kam: 'Tvorų, vartų ir stoginių įmonei',
    text: 'Pavyzdys, kad sistema gali būti ir maža: įjungti tik projektai, failai ir vartų brėžiniai. Įvedus matmenis, sistema nubraižo vartus ir paruošia lapą gamybai.',
    faktai: ['Vaizdai, matmenys ir pjaustymo sąrašas viename lape', 'Brėžinį galima atsisiųsti PDF ir DXF', 'Kitus modulius galima įjungti bet kada'],
    technologijos: 'Go, PostgreSQL, Vue, TypeScript',
    image: 'p-stsoft',
    imageAlt: 'Stumdomų vartų brėžinio lapas su pjaustymo sąrašu',
  },
  {
    id: 'solarplan',
    title: 'SolarPlan',
    kam: 'Saulės elektrinių pardavėjams ir montuotojams',
    text: 'Saulės elektrinių skaičiuoklė. Paskaičiuojama visa elektrinė: moduliai, inverteris, kaupiklis, tvirtinimo detalės, kabeliai ir visos kitos dedamosios dalys. Prie medžiagų pridedami darbai, ir iš karto matoma galutinė kaina, o klientui paruošiamas tvarkingas pasiūlymas.',
    faktai: ['Galią nurodote patys arba ji parenkama pagal suvartojimą', 'Pasiūlymas klientui – PDF', 'Veikia kartu su projektais ir dokumentais'],
    technologijos: 'Go, PostgreSQL, Vue, TypeScript',
    image: 'p-saule',
    imageAlt: 'Saulės elektrinės sąmata: medžiagos ir darbai su kiekiais ir kainomis',
  },
  {
    id: 'programele',
    title: 'Programėlė telefone',
    kam: '„Android“ telefonams, „iPhone“ – pagal užsakymą',
    text: 'Ta pati sistema objekte, tik telefone. Lazerinis matuoklis prijungiamas per „Bluetooth“: išmatavote, ir skaičius jau sąmatoje. Dingus ryšiui, matavimai lieka telefone.',
    faktai: ['Matavimų nereikia perrašinėti iš lapelio', 'Užraktas piršto atspaudu', 'Nauja versija pasiūloma pačioje programėlėje'],
    technologijos: 'Capacitor, Vue, Bluetooth LE',
    image: 'lazeris-2',
    imageAlt: 'Lazerio matavimai telefone',
  },
  {
    id: 'dirbtinis-intelektas',
    title: 'Dirbtinio intelekto pardavėjas',
    kam: 'Įmonėms, kurios gauna daug užklausų',
    text: 'Užklausos iš „Facebook“, el. pašto ir tinklapio suplaukia į vieną vietą. Pardavėjas išsiaiškina, ko žmogui reikia, ir kainą paskaičiuoja tikra įmonės skaičiuokle. Skundus ir didelius užsakymus perduoda žmogui.',
    faktai: ['Paruoštą atsakymą galima patikrinti prieš siunčiant', 'Tą patį klientą atpažįsta, nors jis rašo iš kitos vietos', 'Žinios ir taisyklės – kiekvienai įmonei savos'],
    technologijos: 'Claude API, OpenAI API, Meta API, Google Drive API',
    image: 'di-juodrastis',
    imageAlt: 'Kliento užklausa ir dirbtinio intelekto paruoštas atsakymas su kaina',
  },
  {
    id: 'tinklapiai',
    title: 'Įmonių tinklapiai',
    kam: 'Gamybos ir paslaugų įmonėms',
    text: 'Kiekvienas – su savo dizainu ir pritaikytas telefonui. Naujausių tinklapių tekstus, nuotraukas ir straipsnius įmonė keičia pati, toje pačioje InoSoft sistemoje.',
    faktai: ['Pakeitimai matomi prieš juos paskelbiant', 'Kelios kalbos, kai jų reikia', 'Privatumo politika ir slapukų sutikimas'],
    technologijos: 'Nuxt, Tailwind CSS; ankstesni – Next.js, Prismic',
    nuorodos: [
      { title: 'modernitvora.lt', url: 'https://modernitvora.lt', image: 's-modernitvora' },
      { title: 'vartumita.lt', url: 'https://vartumita.lt', image: 's-vartumita' },
      { title: 'lemara.lt', url: 'https://lemara.lt', image: 'lemara' },
      { title: 'prodtech.lt', url: 'https://www.prodtech.lt', image: 's-prodtech' },
    ],
  },
  {
    id: 'katilas',
    title: 'Namų šildymo valdymas',
    kam: 'Mano paties namams',
    text: 'Visas namų šildymas – vienoje programėlėje: „Viessmann“ katilas, karštas vanduo, grindų siurblys, kiekvieno aukšto termostatas ir vožtuvas. Kiekvienas aukštas turi savo savaitės grafiką, o šildymo temperatūra parenkama pagal kambarį ir orą lauke. Viską galima įjungti, išjungti ar pakeisti iš telefono.',
    faktai: ['Savaitės grafikai šildymui ir karštam vandeniui', 'Dujų suvartojimas ir kaina: diena, savaitė, mėnuo, metai', 'Įspėjimai el. paštu apie gedimą ar per žemą slėgį', 'Kartą per savaitę vanduo pakaitinamas nuo legionelių'],
    technologijos: 'Go, PostgreSQL, Capacitor, Viessmann API, Shelly',
    telefonai: [
      { name: 't-sildymas-pradzia', alt: 'Šildymo ir karšto vandens būsena telefone' },
      { name: 't-sildymas-kreives', alt: 'Šildymo kreivės: temperatūra pagal orą lauke' },
      { name: 't-sildymas-dujos', alt: 'Dujų suvartojimas per savaitę ir kaina' },
    ],
  },
]
