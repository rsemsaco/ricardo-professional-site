export const siteConfig = {
  brand: {
    name: 'Ricardo Maggessi',
    descriptor: 'Psicologia · Dados · Tecnologia',
    signature: 'Entre o humano e o tecnológico.',
  },
  analytics: {
    ga4MeasurementId: 'G-3DVHYBNR8C',
  },
  psychology: {
    crp: null,
    bookingEnabled: false,
    bookingMessageKey: 'psychologyBooking',
    pendingNotice:
      'Minha formação profissional em Psicologia pela Universidade de São Paulo está em andamento. As informações desta página têm caráter acadêmico e educativo. Não ofereço atendimentos psicológicos independentes neste momento.',
  },
  contact: {
    whatsapp: '5511914067030',
    whatsappBaseUrl: 'https://wa.me/5511914067030',
    messages: {
      psychologyBooking:
        'Olá, Ricardo. Encontrei seu site e gostaria de conversar sobre a possibilidade de iniciar psicoterapia.',
      dataGeneral:
        'Olá, Ricardo! Conheci seu portfólio pelo site e gostaria de conversar sobre uma possibilidade de projeto envolvendo dados, inteligência artificial, tecnologia ou inovação.',
      consulting:
        'Olá, Ricardo. Vi sua área de Consultoria & Gestão e gostaria de conversar sobre um processo ou operação do meu negócio.',
      research:
        'Olá, Ricardo. Vi seu trabalho com análise de dados em pesquisa e gostaria de conversar sobre meu projeto.',
      automation:
        'Olá, Ricardo. Tenho um processo que gostaria de automatizar e encontrei seu trabalho pelo site.',
      speaking:
        'Olá, Ricardo. Gostaria de conversar sobre um convite para palestra, curso ou workshop.',
      course:
        'Olá, Ricardo. Gostaria de saber quando o curso PsIcologiA será lançado.',
    },
    social: {
      instagram: 'https://www.instagram.com/maggessiricardo/',
      linkedin:
        'https://www.linkedin.com/in/ricardo-maggessi-coelho-dos-santos-9196b9245',
      lattes: 'https://lattes.cnpq.br/6877318559561924',
    },
  },
  media: {
    psychologyProfile: 'images/psychology/ricardo-profile.webp',
    dataProfile: 'ricardo-data.jpg',
  },
  deployment: {
    githubRepository: 'rsemsaco/ricardo-professional-site',
    githubPagesBasePath: '/',
    githubPagesUrl: 'https://www.ricardomaggessi.com/',
    customDomain: 'www.ricardomaggessi.com',
    apexDomain: 'ricardomaggessi.com',
  },
}

export function buildWhatsAppUrl(messageKey) {
  const message = siteConfig.contact.messages[messageKey] || ''
  return `${siteConfig.contact.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}
