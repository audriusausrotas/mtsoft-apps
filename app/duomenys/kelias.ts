// Vieno užsakymo kelias puslapyje „Apie InoSoft“: etapai ir jų žingsniai su nuotraukomis
export const etapai = [
  { id: 'pasiulymas', title: 'Pasiūlymas', trumpai: 'Nuo skambučio iki kliento patvirtinimo', zingsniai: [
    { img: 'uzklausa-3', title: 'Klientas susisiekia', text: 'Paskambina, parašo arba užpildo formą tinklapyje. Užklausa lieka sistemoje ir vienu mygtuko paspaudimu tampa projektu.' },
    { img: 'samata-8', title: 'Paskaičiuojate per kelias sekundes', text: 'Įvedate ilgį, aukštį ir vartus. Medžiagas, darbus, savikainą ir pelną suskaičiuoja sistema.' },
    { img: 'i-siusti-4-langas', title: 'Išsiunčiate dar nebaigę pokalbio', text: 'Vienas mygtuko paspaudimas, ir pasiūlymas jau kliento pašte.' },
    { img: 'klientas-2', title: 'Klientas patvirtina', text: 'Pasiūlymą atsidaro telefone ar kompiuteryje, prisijungti nereikia. Peržiūri ir pats jį patvirtina, skambinti ar rašyti nebereikia.' },
  ] },
  { id: 'sutartis', title: 'Matavimas ir sutartis', trumpai: 'Tikslūs matmenys, dokumentai ir avansas', zingsniai: [
    { img: 'i-busenos-1', title: 'Užregistruojate matavimą', text: 'Projektui uždedate būseną „Matavimas“. Visi matavimai vienoje vietoje, su adresu ir kliento telefonu.' },
    { img: 'lazeris-2', title: 'Išmatuojate lazeriu', text: 'Objekte matuojate, o skaičiai iš lazerio keliauja tiesiai į sistemą. Lapelių ir perrašinėjimo nebereikia.' },
    { img: 'samata-sarasas', title: 'Perskaičiuojate tikslią sąmatą', text: 'Matmenys jau suvesti, tad užtenka vieno mygtuko paspaudimo. Gaunate tikslų medžiagų ir darbų sąrašą.' },
    { img: 'i-sutartis-5-langas', title: 'Paruošiate sutartį', text: 'Klientas, kaina ir specifikacija ateina iš projekto. Patikrinate ir spaudžiate „Generuoti sutartį“.' },
    { img: 'i-saskaita-3-langas', title: 'Išrašote sąskaitą avansui', text: 'Eilutės surašytos iš sąmatos, numeris parenkamas pats. Jums lieka avanso suma.' },
    { img: 'i-sutartis-7-langas', title: 'Dokumentus išsiunčiate klientui', text: 'Laiškas jau parašytas, PDF prisegtas. Spaudžiate „Siųsti klientui“.' },
  ] },
  { id: 'pasiruosimas', title: 'Pasiruošimas darbams', trumpai: 'Grafikas, medžiagos ir brėžiniai', zingsniai: [
    { img: 't-grafikas', title: 'Sudedate darbus į grafiką', text: 'Pasirenkate dieną ir brigadą. Darbas iš karto atsiranda jos telefone.' },
    { img: 'medziagos-2-langas', title: 'Užsakote medžiagas', text: 'Pažymite sąmatos eilutes ir spaudžiate „Užsakyti“. Laišką tiekėjui su kiekiais ir spalvomis parašo sistema.' },
    { img: 'vartai-5', title: 'Nubraižote vartus', text: 'Brėžinys paruošiamas pagal sąmatos matmenis, kartu su pjaustymo sąrašu gamybai.' },
    { img: 'tvoros-2-langas', title: 'Perduodate į gamybą', text: 'Tarpai persikelia iš sąmatos, detalės išskaičiuojamos automatiškai. Pataisote pagal faktą objekte ir paleidžiate.' },
  ] },
  { id: 'gamyba', title: 'Gamyba ir montavimas', trumpai: 'Nuo staklių iki sumontuoto objekto', zingsniai: [
    { img: 'gamyba-eiga', title: 'Gamyba pagamina', text: 'Prie staklių pažymima, kiek išpjauta ir pagaminta. Biuras tai mato tuo pačiu metu.' },
    { img: 'sandelys-3', title: 'Medžiagos išvežamos', text: 'Vairuotojas mato, ką vežti ir kur, o pristatęs pažymi vienu paspaudimu.' },
    { img: 'i-montuotojas-2', title: 'Brigada vyksta į objektą', text: 'Telefone turi viską: adresą žemėlapyje, kliento numerį, medžiagas, darbus ir brėžinius.' },
    { img: 'montuotojas-3', title: 'Sumontuoja ir pažymi', text: 'Atliktus darbus ir nuotraukas iš objekto matote neskambindami.' },
  ] },
  { id: 'uzbaigimas', title: 'Užbaigimas', trumpai: 'Sąmata pagal faktą, aktas ir garantija', zingsniai: [
    { img: 'i-pridavimas-3', title: 'Perskaičiuojate pagal faktą', text: 'Pataisote tik tai, kas pasikeitė. Nuo šios sumos rašomi visi galutiniai dokumentai.' },
    { img: 'aktas-3-langas', title: 'Paruošiate priėmimo aktą', text: 'Atlikti darbai jau surašyti iš sąmatos. Jei yra trūkumų, įrašote, iki kada juos pašalinsite.' },
    { img: 'i-saskaita-8-langas', title: 'Išrašote galutinę sąskaitą', text: 'Išankstinę paverčiate PVM sąskaita faktūra, o sumokėtas avansas įskaičiuojamas.' },
    { img: 'garantija-2-langas', title: 'Išrašote garantinį raštą', text: 'Prekės jau sąraše, garantijos terminas paimtas iš sutarties.' },
    { img: 'i-buhalterei-6-langas', title: 'Viską išsiunčiate', text: 'Klientui – vienu mygtuko paspaudimu iš projekto. Buhalterei – visi dokumentai viename laiške.' },
    { img: 'ataskaitos-1', title: 'Matote, kiek uždirbote', text: 'Kiekvieno projekto savikaina, pelnas ir marža, o šalia – kiek klientai dar turi sumokėti.' },
  ] },
]
