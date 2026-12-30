export interface Projektas {
  id: string
  title: string
  kam: string
  text: string
  faktai: string[]
  technologijos: string
  image?: string
  imageAlt?: string
  nuorodos?: { title: string; url: string; image?: string }[]
}

// Kiekvienas aprašomas vienodai: kam skirta, ką daro ir kuo išsiskiria, trys faktai, technologijos
export const projektai: Projektas[] = [
  {
    id: 'platforma',
    title: 'Platforma',
    kam: 'Gamybos ir montavimo įmonėms',
    text: 'Projektai, sąmatos, dokumentai, grafikas, gamyba ir montavimas – vienoje sistemoje. Kiekviena įmonė turi savo duomenis, išvaizdą ir tik jai reikalingus modulius. Visas sistemas prižiūriu iš vieno valdymo skydo ir iškart matau, ar viskas veikia.',
    faktai: ['41 modulis: nuo užklausos iki garantinio rašto', 'Savas adresas, logotipas ir spalvos', 'Serveriu, atnaujinimais ir kopijomis rūpinuosi aš'],
    technologijos: 'Go, PostgreSQL, Vue, TypeScript, Tailwind CSS',
    image: 'skydas',
    imageAlt: 'Valdymo skydas: šešių įmonių sistemos ir jų būsena',
    nuorodos: [{ title: 'Plačiau apie Platformą', url: '/platforma' }],
  },
  {
    id: 'mtsoft',
    title: 'MTSoft',
    kam: 'Tvorų gamybos ir montavimo įmonei',
    text: 'Pirmoji mano sistema, iš kurios išaugo Platforma. Apima visą kelią: sąmatą, pasiūlymą klientui, gamybą, sandėlį ir montavimo grafiką. Kasdien dirbu su ja pats, todėl nepatogumus pastebiu pirmas.',
    faktai: ['Gamybos darbuotojai prie staklių pažymi, kas pagaminta', 'Gamybos rodikliai: našumas, prastovos, brokas', 'Tvorų užsakymus priima ir iš kitų įmonių sistemų'],
    technologijos: 'Nuxt, Express, TypeScript, MongoDB, Socket.io',
    image: 'gamyba-mtsoft',
    imageAlt: 'Tvoros gamyba: kiek išpjauta ir pagaminta',
  },
  {
    id: 'svsoft',
    title: 'SVSoft',
    kam: 'Skardinimo ir tvorų montavimo įmonei',
    text: 'Sąmatos, pasiūlymai, medžiagų užsakymai ir montavimo grafikas. Išsiskiria tuo, kad tvoros gamintojui užsakomos tiesiai iš projekto: užsakymas su brėžiniais atsiranda MTSoft sistemoje, o jo būsena grįžta atgal.',
    faktai: ['Užsakymų nebereikia perrašyti ir siųsti laiškais', 'Skardos lankstiniai braižomi pačioje sistemoje', 'Klientas pasiūlymą patvirtina internetu'],
    technologijos: 'Nuxt, Express, TypeScript, MongoDB, Socket.io',
    image: 'i-tvoru-uzsakymas-9',
    imageAlt: 'Tvoros užsakymas gamintojui ir jo būsena',
  },
  {
    id: 'vartumita',
    title: 'Vartumita',
    kam: 'Vartų, tvorų ir automatikos įmonei',
    text: 'Pirmoji įmonė, perėjusi į Platformą. Visas projektas valdomas viename lange: sąmata, sutartis, avansas, medžiagos, montavimas, sąskaita ir garantija. Išsiskiria vartų skaičiuokle ir brėžiniais iš tų pačių matmenų.',
    faktai: ['Dokumentai sudaromi ir išsiunčiami iš projekto', 'Vartų brėžinys su pjaustymo sąrašu gamybai', 'Įmonės tinklapis redaguojamas toje pačioje sistemoje'],
    technologijos: 'Platforma: Go, PostgreSQL, Vue, TypeScript',
    image: 'i-avansas-4',
    imageAlt: 'Projekto langas: klientas, dokumentai ir veiksmai',
  },
  {
    id: 'statometa',
    title: 'Statometa',
    kam: 'Tvorų, vartų ir stoginių įmonei',
    text: 'Pavyzdys, kad sistema gali būti ir maža: įjungti tik projektai, failai ir vartų brėžiniai. Įvedus matmenis, sistema nubraižo vartus ir paruošia lapą gamybai.',
    faktai: ['Vaizdai, matmenys ir pjaustymo sąrašas viename lape', 'Brėžinį galima atsisiųsti PDF ir DXF', 'Kitus modulius galima įjungti bet kada'],
    technologijos: 'Platforma: Go, PostgreSQL, Vue, TypeScript',
    image: 'vartai-5',
    imageAlt: 'Stumdomų vartų brėžinio lapas su pjaustymo sąrašu',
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
    text: 'Kiekvienas – su savo dizainu ir pritaikytas telefonui. Naujausių tinklapių tekstus, nuotraukas ir straipsnius įmonė keičia pati, toje pačioje Platformoje.',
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
    id: 'saule',
    title: 'Saulės elektrinių skaičiuoklė',
    kam: 'Saulės elektrinių pardavėjams',
    text: 'Pagal metinį suvartojimą parenkama įranga, paskaičiuojami darbai ir kaina, o klientui paruošiamas tvarkingas pasiūlymas. Pradžioje buvo atskira programa, dabar – Platformos modulis.',
    faktai: ['Įranga parenkama pagal kliento suvartojimą', 'Pasiūlymas klientui – PDF', 'Veikia kartu su projektais ir dokumentais'],
    technologijos: 'Go, PostgreSQL, Vue; ankstesnė – Nuxt, MongoDB',
    image: 'saule-3',
    imageAlt: 'Saulės elektrinės skaičiavimas pagal metinį suvartojimą',
  },
  {
    id: 'programele',
    title: 'Programėlė matuotojams ir brigadoms',
    kam: 'Darbui objekte su „Android“ telefonu',
    text: 'Lazerinis matuoklis prijungiamas per „Bluetooth“: išmatavote, ir skaičius jau sąmatoje. Dingus ryšiui, matavimai lieka telefone.',
    faktai: ['Matavimų nereikia perrašinėti iš lapelio', 'Užraktas piršto atspaudu', 'Nauja versija pasiūloma pačioje programėlėje'],
    technologijos: 'Capacitor, Vue, Bluetooth LE',
    image: 'lazeris-2',
    imageAlt: 'Lazerio matavimai telefone',
  },
  {
    id: 'katilas',
    title: 'Namų šildymo valdymas',
    kam: 'Mano paties namams',
    text: 'Savas serveris valdo „Viessmann“ katilą, vožtuvus ir siurblį, o telefone matyti temperatūros, grafikai ir statistika.',
    faktai: ['Kambarių termostatai ir savaitės grafikai', 'Įspėjimai apie gedimus', 'Legionelių prevencijos ciklas'],
    technologijos: 'Go, PostgreSQL, Capacitor, Viessmann API, Shelly',
  },
]
