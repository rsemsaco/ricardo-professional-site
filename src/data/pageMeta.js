import { siteConfig } from './siteConfig.js'

const pages = {
  psychology: {
    slug: 'psicologia',
    title: 'Ricardo Maggessi — Psicologia, FAP e Ciência',
    socialTitle: 'Ricardo Maggessi — Psicologia, FAP e Ciência',
    description: 'Conheça a trajetória de Ricardo Maggessi na Psicologia pela USP, sua formação clínica em FAP, experiência hospitalar e pesquisa científica.',
    themeColor: '#2855A6',
    imagePath: siteConfig.media.psychologyProfile,
  },
  data: {
    slug: 'dados',
    title: 'Ricardo Maggessi | Ciência de Dados, IA e Saúde Digital',
    socialTitle: 'Ricardo Maggessi — Dados, Inteligência Artificial e Saúde Digital',
    description: 'Portfólio de Ricardo Maggessi em ciência de dados aplicada, inteligência artificial, saúde digital, pesquisa científica, automação e desenvolvimento de produtos digitais.',
    themeColor: '#000000',
    imagePath: siteConfig.media.dataProfile,
  },
}

export function getPageMeta(mode) {
  const page = pages[mode] || pages.psychology
  return {
    ...page,
    canonical: new URL(page.slug, siteConfig.deployment.githubPagesUrl).href,
    socialImage: new URL(page.imagePath, siteConfig.deployment.githubPagesUrl).href,
  }
}
