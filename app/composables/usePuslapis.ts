/** Puslapio pavadinimas, aprašymas ir dalijimosi duomenys */
export const usePuslapis = (title: string, description: string) => {
  const { siteUrl } = useRuntimeConfig().public
  const url = siteUrl + useRoute().path
  useSeoMeta({ title, description, ogTitle: title, ogDescription: description, ogType: 'website', ogUrl: url, ogLocale: 'lt_LT', ogImage: `${siteUrl}/img/dalintis.jpg`, twitterCard: 'summary_large_image' })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}
