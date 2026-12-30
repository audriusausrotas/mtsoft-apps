export interface Projektas {
  id: string
  title: string
  kam: string
  text: string[]
  faktai: string[]
  technologijos: string
  image?: string
  imageAlt?: string
  nuorodos?: { title: string; url: string }[]
}

// Klientų sistemos be įmonių pavadinimų: juos įrašyti tik gavus sutikimą
export const projektai: Projektas[] = [
  {
    id: 'platforma',
    title: 'Platforma',
    kam: 'Verslo valdymo sistema gamybos ir montavimo įmonėms',
    text: [
      'Naujausias ir didžiausias mano darbas. Trijų įmonių sistemos buvo panašios, bet kiekviena – atskira programa, todėl tą patį pataisymą tekdavo daryti kelis kartus. Platforma jas sujungė: programa viena, o kiekviena įmonė turi savo duomenis, išvaizdą ir tik jai reikalingas dalis.',
    ],
    faktai: ['41 modulis: nuo užklausos iki garantinio rašto', 'Visos įmonės atnaujinamos iš vieno valdymo skydo', 'Kopijos kasnakt, atkūrimas tikrinamas automatiškai'],
    technologijos: 'Go, PostgreSQL, Vue, TypeScript, Tailwind CSS',
    image: 'm-projektas',
    imageAlt: 'Projekto langas Platformoje',
    nuorodos: [{ title: 'Plačiau apie Platformą', url: '/platforma' }],
  },
  {
    id: 'gamybos-sistema',
    title: 'Sistema tvorų gamybos įmonei',
    kam: '14 žmonių: biuras, cechas ir montavimo brigados',
    text: [
      'Pirmoji didelė sistema. Sukūriau ją įmonei, kurioje pats ja naudojuosi, todėl kiekvieną dieną matau, kas joje patogu, o kas ne. Iš jos išaugo Platforma.',
    ],
    faktai: ['Anksčiau per dieną – apie 5 sąmatos, dabar 5 sąmatos per 10 minučių', 'Pirmą kartą įmonėje atsirado gamybos rodikliai: našumas, prastovos, brokas', 'Daugiau nei 300 serverio užklausų tipų, automatiniai testai'],
    technologijos: 'Nuxt, Express, TypeScript, MongoDB, Socket.io',
    image: 'm-projektai',
    imageAlt: 'Projektų sąrašas pagal būseną',
  },
  {
    id: 'pardavimu-agentas',
    title: 'Dirbtinio intelekto pardavėjas',
    kam: 'Atsako į užklausas iš šešių vietų',
    text: [
      '„Facebook“ formos, komentarai, „Messenger“, el. paštas, tinklapio pokalbis ir skaičiuoklė suplaukia į vieną srautą. Agentas išsiaiškina, ko žmogui reikia, apskaičiuoja kainą tikra įmonės skaičiuokle ir pateikia pasiūlymą. Skundus ir didelius užsakymus perduoda žmogui.',
    ],
    faktai: ['5–20 užklausų per dieną, sezono piko metu – iki 100', 'Tą patį klientą atpažįsta, nors jis rašo iš kitos vietos', 'Kas savaitę paruošia „Facebook“ įrašą su nuotraukomis ir tekstu'],
    technologijos: 'Claude API, OpenAI API, Meta API, Google Drive API, Playwright',
  },
  {
    id: 'programele',
    title: 'Programėlė matuotojams ir brigadoms',
    kam: '„Android“ telefonui',
    text: ['Lazerinis matuoklis prijungiamas per „Bluetooth“. Išmatavote – skaičius jau sąmatoje. Dingus ryšiui, matavimai lieka telefone.'],
    faktai: ['Matavimai objekte iškart patenka į sąmatą', 'Užraktas piršto atspaudu', 'Nauja versija pasiūloma pačioje programėlėje'],
    technologijos: 'Capacitor, Vue, Bluetooth LE',
    image: 'lazeris-2',
    imageAlt: 'Lazerio matavimai telefone',
  },
  {
    id: 'katilas',
    title: 'Namų šildymo valdymas',
    kam: 'Mano paties „Viessmann“ katilui',
    text: ['Savas serveris valdo katilą, vožtuvus ir siurblį, o telefone matyti temperatūros, grafikai ir statistika.'],
    faktai: ['Kambarių termostatai ir savaitės grafikai', 'Legionelių ciklas ir įspėjimai apie gedimus', 'Naujas serveris patikrintas su atsitiktinių parų scenarijais: sprendimai turi sutapti su senojo'],
    technologijos: 'Go, PostgreSQL, Capacitor, Viessmann API, Shelly',
  },
  {
    id: 'metalo-imones',
    title: 'Sistemos vartų ir skardinimo įmonėms',
    kam: 'Dvi įmonės, kurių užsakymai keliauja į trečią',
    text: ['Sąmatos, pasiūlymai ir užsakymai dviem metalo gaminių įmonėms. Užsakymas su brėžiniais ir failais iš jų sistemos automatiškai atsiranda tvorų gamintojo sistemoje, o būsena grįžta atgal.'],
    faktai: ['Brėžinių ir failų persiųsti laiškais nebereikia', 'Viena įmonė jau dirba Platformoje'],
    technologijos: 'Nuxt, Express, MongoDB; dabar – Platforma',
    image: 'vartai-2',
    imageAlt: 'Stumdomų vartų brėžinys su matmenimis',
  },
  {
    id: 'saule',
    title: 'Saulės elektrinių sąmatos',
    kam: 'Skaičiavimai ir komerciniai pasiūlymai',
    text: ['Skaičiuoklė saulės elektrinių pardavėjams: įranga, darbai, kaina ir tvarkingas PDF pasiūlymas klientui.'],
    faktai: ['Saulės elektrinių skaičiuoklė yra ir Platformoje'],
    technologijos: 'Nuxt, Express, MongoDB, PDF',
    image: 'saule-3',
    imageAlt: 'Saulės elektrinės skaičiavimas pagal metinį suvartojimą',
  },
  {
    id: 'tinklapiai',
    title: 'Įmonių tinklapiai',
    kam: 'Turinį keičia pačios įmonės',
    text: ['Greiti tinklapiai su savo dizainu, keliomis kalbomis ir redaktoriumi. Naujausi redaguojami toje pačioje Platformoje.'],
    faktai: ['Žemėlapis ir statistika – tik lankytojui sutikus', 'Veikia ir tada, kai redaktoriaus serveris neatsako'],
    technologijos: 'Nuxt, Tailwind CSS; ankstesni – Next.js, Prismic',
    image: 'lemara',
    imageAlt: 'CNC detalių gamybos įmonės tinklapio pradžia',
    nuorodos: [
      { title: 'lemara.lt', url: 'https://lemara.lt' },
      { title: 'prodtech.lt', url: 'https://www.prodtech.lt' },
    ],
  },
]
