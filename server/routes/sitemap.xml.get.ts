import { instrukcijos } from '../../app/duomenys/instrukcijos'
import { moduliai } from '../../app/duomenys/moduliai'

export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const paths = ['/', '/platforma', ...moduliai.map(({ id }) => `/platforma/${id}`), '/instrukcijos', ...instrukcijos.map(({ id }) => `/instrukcijos/${id}`), '/projektai', '/apie']
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `<url><loc>${siteUrl}${path}</loc></url>`).join('')}</urlset>`
})
