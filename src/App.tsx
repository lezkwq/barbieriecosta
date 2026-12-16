import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BuildingsIcon as Buildings } from '@phosphor-icons/react/dist/csr/Buildings'
import { CalendarDotsIcon as CalendarDots } from '@phosphor-icons/react/dist/csr/CalendarDots'
import { ChatCircleDotsIcon as ChatCircleDots } from '@phosphor-icons/react/dist/csr/ChatCircleDots'
import { FileTextIcon as FileText } from '@phosphor-icons/react/dist/csr/FileText'
import { HouseIcon as House } from '@phosphor-icons/react/dist/csr/House'
import { KeyIcon as Key } from '@phosphor-icons/react/dist/csr/Key'
import { ListIcon as List } from '@phosphor-icons/react/dist/csr/List'
import { PaintBrushBroadIcon as PaintBrushBroad } from '@phosphor-icons/react/dist/csr/PaintBrushBroad'
import { PaintRollerIcon as PaintRoller } from '@phosphor-icons/react/dist/csr/PaintRoller'
import { StarIcon as Star } from '@phosphor-icons/react/dist/csr/Star'
import { StorefrontIcon as Storefront } from '@phosphor-icons/react/dist/csr/Storefront'
import { WhatsappLogoIcon as WhatsappLogo } from '@phosphor-icons/react/dist/csr/WhatsappLogo'
import { XIcon as X } from '@phosphor-icons/react/dist/csr/X'
import { asset, business, whatsapp } from './business'
import LowerSections, { Footer } from './LowerSections'

const nav = [
  ['inicio', 'Início'], ['servicos', 'Serviços'], ['como-funciona', 'Como funciona'],
  ['diferenciais', 'Nossa equipe'], ['avaliacoes', 'Avaliações'], ['cores', 'Cores'],
]

const options = [
  { category: 'Seu lar', title: 'Uma casa renovada', description: 'Novas cores para casas e apartamentos, com atenção ao acabamento.', action: 'Quero renovar meu lar', icon: House, color: 'yellow', message: business.messages.residential },
  { category: 'Seu imóvel', title: 'Pronto para recomeçar', description: 'Vai mudar, alugar ou entregar o imóvel? Converse sobre a repintura.', action: 'Conversar sobre a pintura', icon: Key, color: 'cyan', message: business.messages.handover },
  { category: 'Sua empresa', title: 'Um novo visual', description: 'Converse sobre a pintura do seu comércio, escritório ou fachada.', action: 'Pedir meu orçamento', icon: Buildings, color: 'blue', message: business.messages.commercial },
] as const

const steps = [
  { title: 'Conte sua ideia', copy: 'Chame no WhatsApp e diga o que precisa pintar. Nosso atendimento funciona 24 horas.', icon: ChatCircleDots, color: 'orange' },
  { title: 'Alinhe os detalhes', copy: 'Envie fotos e a localização do imóvel para conversar sobre o serviço e o orçamento.', icon: FileText, color: 'navy' },
  { title: 'Combine a data', copy: 'Acerte com a equipe os prazos e o melhor horário para a execução da pintura.', icon: CalendarDots, color: 'yellow' },
  { title: 'Renove seu espaço', copy: 'Do início ao acabamento, cada detalhe conta para dar uma nova vida ao seu imóvel.', icon: PaintRoller, color: 'blue' },
] as const

const services = [
  { title: 'Pintura de casas e apartamentos', copy: 'Quer mudar as cores do seu lar? Conte com capricho e atenção aos detalhes para renovar seus ambientes.', icon: PaintBrushBroad, color: 'orange', message: business.messages.residential },
  { title: 'Pintura de espaços comerciais', copy: 'Uma nova pintura faz diferença na apresentação do seu negócio. Fale com a equipe sobre o seu espaço.', icon: Storefront, color: 'navy', message: business.messages.commercial },
  { title: 'Pintura externa e fachadas', copy: 'Dê um novo visual à parte de fora do imóvel. Converse sobre as superfícies, as cores e o acabamento desejado.', icon: Buildings, color: 'cyan', message: business.messages.maintenance },
  { title: 'Repintura e renovação', copy: 'Para mudar de ambiente ou preparar o imóvel para uma nova fase, combine a pintura e os detalhes pelo WhatsApp.', icon: Key, color: 'yellow', message: business.messages.realtor },
] as const

function ContactLink({ children, className, message }: { children: ReactNode; className: string; message?: string }) {
  return <a className={className} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">{children}</a>
}

function Header({ scrolled }: { scrolled: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!menuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const desktop = window.matchMedia('(min-width: 861px)')
    const closeOnDesktop = () => { if (desktop.matches) dialog.current?.close() }
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      desktop.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  return (
    <header id="site-header" className="site-header" data-scrolled={scrolled}>
      <div className="shell header-inner">
        <a href="#inicio" className="site-brand" aria-label={`${business.brand}, início`}>
          <img src={asset('assets/brand/wordmark.svg')} alt="" width="122" height="72" />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>
        <ContactLink className="btn header-contact">Pedir orçamento</ContactLink>
        <button id="menu-toggle" type="button" className="menu-toggle" aria-label="Abrir menu" aria-controls="menu-mobile" aria-expanded={menuOpen} onClick={() => {
          dialog.current?.showModal()
          setMenuOpen(true)
        }}>
          <List size={26} aria-hidden="true" />
        </button>
      </div>
      <dialog id="menu-mobile" ref={dialog} className="menu-mobile" aria-label="Menu principal" onClose={() => setMenuOpen(false)} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close()
      }}>
        <div className="menu-panel">
          <button type="button" className="menu-toggle menu-close" autoFocus aria-label="Fechar menu" onClick={() => dialog.current?.close()}><X size={24} aria-hidden="true" /></button>
          <nav aria-label="Navegação em dispositivos móveis">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => dialog.current?.close()}>{label}</a>)}
          </nav>
          <ContactLink className="btn btn-dark"><WhatsappLogo size={21} aria-hidden="true" /> Pedir orçamento</ContactLink>
        </div>
      </dialog>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-paint" aria-hidden="true"><span /></div>
      <picture>
        <source media="(max-width: 680px)" srcSet={asset('assets/painting/hero-paint-roller-mobile.webp')} type="image/webp" width="700" height="497" />
        <source srcSet={asset('assets/painting/hero-paint-roller.webp')} media="(width > 680px)" type="image/webp" width="1320" height="937" />
        <source media="(max-width: 680px)" srcSet={asset('assets/painting/hero-paint-roller-mobile.png')} width="700" height="497" />
        <img className="hero-roller" src={asset('assets/painting/hero-paint-roller.png')} alt="" width="1320" height="937" fetchPriority="high" />
      </picture>
      <div className="shell hero-shell">
        <div className="hero-copy">
          <p className="hero-location">Pintura em Florianópolis · Santinho</p>
          <h1 id="hero-title">Seu imóvel<br />de cara nova.</h1>
          <p className="hero-description">Pintura com capricho, organização e atenção aos detalhes. Aberto 24 horas, todos os dias.</p>
          <div className="hero-choices">
            <ContactLink className="btn hero-residential" message={business.messages.residential}>
              <span className="button-icon"><House size={20} aria-hidden="true" /></span>
              Residencial
            </ContactLink>
            <ContactLink className="btn btn-dark hero-commercial" message={business.messages.commercial}>
              <span className="button-icon"><PaintRoller size={20} aria-hidden="true" /></span>
              Comercial
            </ContactLink>
          </div>
          <a className="hero-rating" aria-label={business.rating} href={business.maps} target="_blank" rel="noopener noreferrer">
            <span className="hero-stars" aria-hidden="true">{Array.from({ length: 5 }, (_, index) => <Star key={index} weight="fill" size={15} />)}</span>
            5,0 no Google <span aria-hidden="true">·</span> 7 avaliações
          </a>
        </div>
      </div>
    </section>
  )
}

function PaintingOptions() {
  return (
    <section className="options" aria-labelledby="options-title">
      <h2 id="options-title" className="sr-only">Opções de pintura</h2>
      <div className="transition transition-options" aria-hidden="true" />
      <div className="shell options-layout">
        <div className="option-card-set">
          {options.map(({ category, title, description, action, icon: Icon, color, message }) => (
            <a key={title} className={`option-card accent-${color}`} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
              <span className="option-icon"><Icon size={26} aria-hidden="true" /></span>
              <span className="option-category">{category}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="option-action">{action}</span>
            </a>
          ))}
        </div>
        <div className="options-copy">
          <p className="options-heading">Seu espaço merece<br /><strong>um novo cuidado.</strong></p>
          <p className="options-description">Da casa ao espaço de trabalho, uma boa pintura valoriza cada ambiente. A Barbieri e Costa Pinturas está no Santinho, em Florianópolis, para conversar sobre o seu projeto e combinar um serviço com atenção aos detalhes.</p>
          <ContactLink className="btn btn-light">Falar com a equipe</ContactLink>
        </div>
      </div>
    </section>
  )
}

function Process() {
  return (
    <section id="como-funciona" className="process" aria-labelledby="process-title">
      <div className="transition transition-process" aria-hidden="true" />
      <div className="shell process-content">
        <h2 id="process-title">Sua ideia ganha cor<br /><strong>com tudo combinado.</strong></h2>
        <ol className="step-grid">
          {steps.map(({ title, copy, icon: Icon, color }, index) => (
            <li key={title} className={`step-card accent-${color}`}>
              <div className="step-top">
                <h3>{index + 1}. {title}</h3>
                <Icon size={42} weight="light" aria-hidden="true" />
              </div>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
        <p className="process-note">Atendimento 24 horas para conversar sobre a sua pintura. A execução é combinada com você.</p>
        <ContactLink className="btn btn-dark"><WhatsappLogo className="cta-icon" size={20} aria-hidden="true" /> Chamar no WhatsApp</ContactLink>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="servicos" className="services" aria-labelledby="services-title">
      <div className="shell">
        <h2 id="services-title">Pintura para <strong>seu espaço</strong></h2>
        <div className="service-grid">
          {services.map(({ title, copy, icon: Icon, color, message }) => (
            <a className={`service-card accent-${color}`} key={title} href={whatsapp(message)} target="_blank" rel="noopener noreferrer">
              <Icon className="service-icon" size={44} weight="duotone" aria-hidden="true" />
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [heroExited, setHeroExited] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('inicio')
    if (!hero) return
    const updateHeader = () => setScrolled(window.scrollY > 18)
    updateHeader()
    window.addEventListener('scroll', updateHeader, { passive: true })
    const observer = new IntersectionObserver(([entry]) => {
      setHeroExited(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0)
    })
    observer.observe(hero)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateHeader)
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
      <Header scrolled={scrolled} />
      <main id="conteudo">
        <Hero />
        <PaintingOptions />
        <Process />
        <Services />
        <LowerSections />
      </main>
      <Footer />
      <div id="whatsapp-fixo" className="floating-cta" data-active={heroExited} inert={!heroExited}>
        <ContactLink className="btn btn-dark"><WhatsappLogo size={23} aria-hidden="true" /> Pedir meu orçamento</ContactLink>
      </div>
    </>
  )
}
