import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App'
import { business } from './business'

const structuredData = document.createElement('script')
structuredData.type = 'application/ld+json'
structuredData.text = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'HousePainter',
  name: business.brand,
  description: 'Serviços de pintura em Florianópolis, com base no Santinho. Atendimento 24 horas, todos os dias.',
  telephone: `+${business.phone}`,
  address: {
    '@type': 'PostalAddress',
    ...business.address,
  },
  areaServed: [business.coverage],
  openingHours: business.openingHours,
  sameAs: [business.instagram],
  hasMap: business.maps,
})
document.head.append(structuredData)

createRoot(document.getElementById('root')!).render(<App />)
