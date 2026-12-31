/** Puslapio pavadinimas, aprašymas ir dalijimosi duomenys; `trumpas` – pavadinimas po baneriu, kai nuoroda įrašoma į Viber ar kitur */
export const usePuslapis = (title: string, description: string, trumpas = title) => {
  const { siteUrl } = useRuntimeConfig().public
  const url = siteUrl + useRoute().path
  useSeoMeta({ title, description, ogTitle: trumpas, ogDescription: description, ogType: 'website', ogUrl: url, ogLocale: 'lt_LT', ogImage: `${siteUrl}/img/inosoft-baneris.png`, ogImageWidth: 1200, ogImageHeight: 630, ogImageAlt: 'InoSoft – įmonės valdymo sistema', twitterCard: 'summary_large_image' })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
