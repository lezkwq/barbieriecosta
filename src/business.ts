export const business = {
  brand: 'Barbieri e Costa Pinturas',
  phone: '5548988761798',
  phoneDisplay: '(48) 98876-1798',
  address: {
    streetAddress: 'Servidão João de Souza Filho, Santinho',
    addressLocality: 'Florianópolis',
    addressRegion: 'SC',
    postalCode: '88058-744',
    addressCountry: 'BR',
  },
  coverage: 'Florianópolis',
  hoursDisplay: 'Aberto 24 horas, todos os dias',
  openingHours: 'Mo-Su 00:00-23:59',
  instagram: 'https://www.instagram.com/barbiericosta_pinturas/',
  maps: 'https://www.google.com/maps/place/Barbieri+e+Costa+pinturas/@-27.4513162,-48.3815951,17z/data=!4m16!1m9!3m8!1s0x95276b197b8073bd:0xec83aa4f12c80f3!2sBarbieri+e+Costa+pinturas!8m2!3d-27.4513162!4d-48.3815951!9m1!1b1!16s%2Fg%2F11yty9nqn7!3m5!1s0x95276b197b8073bd:0xec83aa4f12c80f3!8m2!3d-27.4513162!4d-48.3815951!16s%2Fg%2F11yty9nqn7?entry=ttu',
  rating: '5,0 de 5 no Google · 7 avaliações',
  history: {
    title: 'Capricho reconhecido por quem contrata',
    body: 'A Barbieri e Costa Pinturas fica no Santinho, em Florianópolis. Nas avaliações do Google, clientes destacam a atenção aos detalhes, a organização e o cuidado com o acabamento.',
    detail: 'Uma equipe de confiança para conversar sobre a pintura do seu imóvel e combinar cada etapa do serviço.',
  },
  messages: {
    default: 'Olá, Barbieri e Costa Pinturas! Encontrei o site e gostaria de conversar sobre um orçamento em Florianópolis.',
    residential: 'Olá, Barbieri e Costa Pinturas! Gostaria de um orçamento para pintar minha casa ou apartamento em Florianópolis.',
    commercial: 'Olá, Barbieri e Costa Pinturas! Gostaria de conversar sobre a pintura de um espaço comercial em Florianópolis.',
    handover: 'Olá, Barbieri e Costa Pinturas! Preciso renovar a pintura de um imóvel e gostaria de combinar um orçamento.',
    maintenance: 'Olá, Barbieri e Costa Pinturas! Gostaria de avaliar a pintura externa ou a fachada do meu imóvel.',
    realtor: 'Olá, Barbieri e Costa Pinturas! Gostaria de conversar sobre a repintura e a renovação dos ambientes do meu imóvel.',
    reviews: 'Olá, Barbieri e Costa Pinturas! Vi as avaliações no site e gostaria de solicitar um orçamento de pintura.',
    house: 'Olá, Barbieri e Costa Pinturas! Acessei o site e gostaria de um orçamento para pintar minha casa em Florianópolis.',
  },
} as const

export function whatsapp(message: string = business.messages.default) {
  return `https://wa.me/${business.phone}?text=${encodeURIComponent(message)}`
}

export function asset(path: string) {
  return new URL(path, new URL(import.meta.env.BASE_URL, document.baseURI)).href
}
