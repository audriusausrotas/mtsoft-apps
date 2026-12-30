# Audrius Aušrotas

Asmeninis tinklapis: Platformos pristatymas, projektai, instrukcijos ir apie autorių. Nuxt 4 + Tailwind CSS 4, be redaktoriaus – tekstai
kode.

- `app/duomenys/` – visi tekstai: `as.ts` (kontaktai, meniu), `moduliai.ts` (Platformos modulių aprašymai), `instrukcijos.ts` (žingsniai ir jų
  nuotraukos), `projektai.ts`
- `app/components/Grotuvas.vue` ir `Kadras.vue` – instrukcijos: ekranas priartėja prie vietos, kurią reikia paspausti; `Kelias.vue` – vieno
  užsakymo kelias slenkant; `Sluoksniai.vue` – pradžios ekranai
- `images-src/*.png` ir `images-src/zymos.json` (paspaudimo vietos procentais) → `npm run images` → `public/img` ir `nuotraukos.json`.
  Originalai į git nekeliami. Nuotraukos – tik iš bandomosios įmonės su išgalvotais duomenimis

Klientų sistemų įmonės neįvardijamos, kol nėra jų sutikimo.

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # → .output/
```

Serveryje – `NUXT_PUBLIC_SITE_URL` (adresas be pasvirojo brūkšnio gale). Įkėlimas – `.github/workflows/deploy.yml`.
