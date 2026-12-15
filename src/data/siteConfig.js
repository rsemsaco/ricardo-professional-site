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
        'Olá, Ricardo! Conheci seu trabalho em consultoria, estratégia e produtos digitais pelo site e gostaria de conversar sobre uma possível solução para minha organização.',
      research:
        'Olá, Ricardo! Conheci seu trabalho em ciência de dados e pesquisa aplicada pelo site e gostaria de conversar sobre meu projeto de pesquisa.',
      automation:
        'Olá, Ricardo! Conheci seu trabalho em inteligência artificial e automação pelo site e gostaria de conversar sobre uma aplicação ou processo da minha organização.',
      speaking:
        'Olá, Ricardo! Gostaria de conversar sobre um convite para palestra, curso ou workshop.',
      course:
        'Olá, Ricardo! Conheci a proposta do curso PsicologIA pelo seu site e gostaria de receber mais informações sobre o lançamento.',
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
