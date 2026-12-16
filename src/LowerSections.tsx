import { useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, TouchEvent } from 'react'
import { ChatCircleTextIcon as ChatCircleText } from '@phosphor-icons/react/dist/csr/ChatCircleText'
import { InstagramLogoIcon as InstagramLogo } from '@phosphor-icons/react/dist/csr/InstagramLogo'
import { MapPinIcon as MapPin } from '@phosphor-icons/react/dist/csr/MapPin'
import { PaintBrushIcon as PaintBrush } from '@phosphor-icons/react/dist/csr/PaintBrush'
import { ShieldCheckIcon as ShieldCheck } from '@phosphor-icons/react/dist/csr/ShieldCheck'
import { StarIcon as Star } from '@phosphor-icons/react/dist/csr/Star'
import { WhatsappLogoIcon as WhatsappLogo } from '@phosphor-icons/react/dist/csr/WhatsappLogo'
import { asset, business, whatsapp } from './business'
import './lower.css'

const art = {
  logo: asset('assets/brand/monogram.svg'),
  brush: asset('assets/painting/large-paint-brush.png'),
  brushWebp: asset('assets/painting/large-paint-brush.webp'),
  navyTexture: asset('assets/textures/navy-paint-texture.jpg'),
  navyEdge: asset('assets/textures/paint-edge-horizontal.png'),
  yellowStroke: asset('assets/textures/brush-stroke-yellow.png'),
  house: asset('assets/house/house-exterior.png'),
  houseWebp: asset('assets/house/house-exterior.webp'),
  wallMask: asset('assets/house/house-wall-mask.png'),
}

const annotations = [
  ['acabamento', 'Acabamento caprichado'],
  ['cuidado', 'Cuidado com o imóvel'],
  ['preco', 'Preço justo'],
  ['experiencia', 'Equipe de confiança'],
  ['organizacao', 'Organização'],
  ['atendimento', 'Atendimento 24 horas'],
] as const

type Review = {
  name: string
  initials: string
  quote: string
  photo?: string
}

const reviews: readonly Review[] = [
  { name: 'Luana Barbieri', initials: 'LB', quote: 'Trabalho muito bem feito, com atenção aos detalhes e ótimo acabamento. Profissional pontual, organizado e comprometido com o resultado. Recomendo muito' },
  { name: 'Jacson Luis Neinas', initials: 'JN', quote: 'Trabalho muito bem feito. Profissionais dedicados e de confiança. 👏🏻👏🏻👏🏻👏🏻APROVADO.' },
  { name: 'Patricia PC', initials: 'PC', quote: 'Serviço da melhor qualidade,muito capricho e excelência,recomendo de olhos fechados' },
  { name: 'Terezinha Barbieri', initials: 'TB', quote: 'Trabalho execelente, recomendo! Terminou no tempo combinado e comnpreco justo!' },
  { name: 'Carlos Rodrigues', initials: 'CR', quote: 'Excelente trabalho, com muito capricho, disponibilidade,  compromisso do, muito bom profissional.' },
  { name: 'Patrick Pereira', initials: 'PP', quote: 'Ótima experiência, excelentes profissionais!' },
]

const paintColors = [
  { name: 'Branco gelo', value: '#eef0eb' },
  { name: 'Areia', value: '#d5b68e' },
  { name: 'Cinza claro', value: '#b9bcc0' },
  { name: 'Cinza azulado', value: '#879cae' },
  { name: 'Verde suave', value: '#a0b89a' },
  { name: 'Azul suave', value: '#8fbed6' },
] as const

function Differentials() {
  return (
    <section id="diferenciais" className="why" aria-labelledby="why-title">
      <div className="shell why-stage">
        <div className="why-orbits" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <h2 id="why-title" className="why-title">Capricho que faz<br /><strong>a diferença.</strong></h2>
        <picture className="why-brush">
          <source srcSet={art.brushWebp} type="image/webp" />
          <img src={art.brush} alt="" width="606" height="1080" loading="lazy" decoding="async" />
        </picture>
        <ul className="why-annotations">
          {annotations.map(([id, label]) => <li key={id} className={`why-note why-note--${id}`}>{label}</li>)}
        </ul>
      </div>
      <div className="why-card">
        <div className="why-mark" aria-hidden="true">
          <img src={art.logo} alt="" loading="lazy" width="324" height="250" />
        </div>
        <ul>
          <li>
            <PaintBrush className="why-icon why-icon--blue" size={27} aria-hidden="true" />
            <div>
              <h3>{business.history.title}</h3>
              <p>{business.history.body} {business.history.detail}</p>
            </div>
          </li>
          <li>
            <ShieldCheck className="why-icon why-icon--orange" size={27} aria-hidden="true" />
            <div>
              <h3>Organização e cuidado com seu espaço</h3>
              <p>Uma pintura bem feita aparece no acabamento. O cuidado e a dedicação são pontos lembrados por nossos clientes.</p>
            </div>
          </li>
          <li>
            <ChatCircleText className="why-icon why-icon--navy" size={27} aria-hidden="true" />
            <div>
              <h3>Aberto 24 horas, todos os dias</h3>
              <p>Fale com a Barbieri e Costa Pinturas pelo WhatsApp. Conte sua ideia e combine o orçamento, os prazos e a execução do serviço.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}

function ReviewContent({ review }: { review: Review }) {
  return (
    <>
      <span className="review-card-header">
        <span className="review-avatar" aria-hidden="true">
          {review.photo ? <img src={asset(review.photo)} alt="" width="48" height="48" loading="lazy" /> : review.initials}
        </span>
        <span>
          <span className="review-name">{review.name}</span>
          <span className="review-source"><Star size={13} aria-hidden="true" /> Avaliação no Google</span>
        </span>
      </span>
      <span className="review-quote">“{review.quote}”</span>
    </>
  )
}

function getReviewIndex(index: number) {
  return (index + reviews.length) % reviews.length
}

function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(1)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const indicators = useRef<Array<HTMLButtonElement | null>>([])
  const previousIndex = getReviewIndex(currentIndex - 1)
  const nextIndex = getReviewIndex(currentIndex + 1)
  const current = reviews[currentIndex]

  function changeByKey(event: KeyboardEvent<HTMLDivElement>) {
    const steps: Record<string, number> = {
      ArrowLeft: previousIndex,
      ArrowRight: nextIndex,
      Home: 0,
      End: reviews.length - 1,
    }
    const destination = steps[event.key]
    if (destination === undefined) return

    event.preventDefault()
    setCurrentIndex(destination)
    if (event.target instanceof HTMLButtonElement && event.target.classList.contains('review-dot')) {
      indicators.current[destination]?.focus()
    }
  }

  function startSwipe(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  function finishSwipe(event: TouchEvent<HTMLDivElement>) {
    if (!touchStart.current || !event.changedTouches.length) return

    const touch = event.changedTouches[0]
    const shiftX = touch.clientX - touchStart.current.x
    const shiftY = touch.clientY - touchStart.current.y
    touchStart.current = null
    if (Math.abs(shiftX) > 44 && Math.abs(shiftX) > Math.abs(shiftY) * 1.3) {
      setCurrentIndex(shiftX < 0 ? nextIndex : previousIndex)
    }
  }

  return (
    <section
      id="avaliacoes"
      className="reviews"
      aria-labelledby="reviews-title"
      style={{
        '--navy-paint': `url(${art.navyTexture})`,
        '--reviews-edge': `url(${art.navyEdge})`,
        '--yellow-stroke': `url(${art.yellowStroke})`,
      } as CSSProperties}
    >
      <div className="shell reviews-inner">
        <h2 id="reviews-title">A confiança de quem<br /> <strong>já contratou</strong></h2>
        <p className="reviews-rating"><Star size={18} weight="fill" aria-hidden="true" /> {business.rating}</p>
        <div data-reviews onKeyDown={changeByKey} role="group" aria-label="Avaliações selecionadas do Google">
          <div
            className="reviews-stage"
            onTouchStart={startSwipe}
            onTouchEnd={finishSwipe}
            onTouchCancel={() => { touchStart.current = null }}
          >
            <button className="review-card review-card--previous" type="button" aria-label={`Ler avaliação de ${reviews[previousIndex].name}`} onClick={() => setCurrentIndex(previousIndex)}>
              <ReviewContent review={reviews[previousIndex]} />
            </button>
            <article key={current.name} className="review-card review-card--current" aria-label={`Avaliação de ${current.name}`}>
              <ReviewContent review={current} />
            </article>
            <button className="review-card review-card--next" type="button" aria-label={`Ler avaliação de ${reviews[nextIndex].name}`} onClick={() => setCurrentIndex(nextIndex)}>
              <ReviewContent review={reviews[nextIndex]} />
            </button>
          </div>
          <div className="review-indicators" role="group" aria-label="Selecionar avaliação">
            {reviews.map((review, index) => (
              <button
                key={review.name}
                className="review-dot"
                type="button"
                ref={node => { indicators.current[index] = node }}
                aria-label={`Mostrar avaliação de ${review.name}`}
                aria-current={index === currentIndex ? 'true' : undefined}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
          <span className="lower-sr-only" aria-live="polite" aria-atomic="true">
            Avaliação de {current.name}. {current.quote}
          </span>
        </div>
        <div className="reviews-links">
          <a className="reviews-all" href={business.maps} target="_blank" rel="noopener noreferrer">Ver todas as avaliações no Google</a>
          <a className="btn btn-light" href={whatsapp(business.messages.reviews)} target="_blank" rel="noopener noreferrer">
            <WhatsappLogo size={20} aria-hidden="true" /> Quero falar com a equipe
          </a>
        </div>
      </div>
    </section>
  )
}

function ColorVisualizer() {
  const [colorIndex, setColorIndex] = useState<number | null>(null)
  const current = paintColors[colorIndex ?? 0]
  const houseMessage = business.messages.house
  const message = colorIndex === null ? houseMessage : `${houseMessage} Gostei da opção ${current.name.toLocaleLowerCase('pt-BR')} apresentada no simulador.`

  return (
    <section id="cores" className="visualizer" data-color-visualizer aria-labelledby="colors-title">
      <div className="shell visualizer-layout">
        <div className="visualizer-copy">
          <h2 id="colors-title">Uma nova cor,<br /> um <strong>novo começo.</strong></h2>
          <p>Experimente as tonalidades na fachada e leve sua ideia para a Barbieri e Costa Pinturas. Vamos conversar sobre a pintura da sua casa?</p>
        </div>
        <figure className="visualizer-figure">
          <span className="visualizer-note" aria-hidden="true">Qual combina com você?</span>
          <div className="visualizer-house">
            <picture>
              <source srcSet={art.houseWebp} type="image/webp" />
              <img src={art.house} alt="Casa ilustrativa com telhado inclinado e jardim" width="1100" height="563" loading="lazy" decoding="async" />
            </picture>
            <div
              className="visualizer-paint"
              aria-hidden="true"
              style={{ '--mask-wall': `url(${art.wallMask})`, '--wall-color': colorIndex === null ? 'transparent' : current.value } as CSSProperties}
            />
          </div>
          <figcaption>Simulação ilustrativa. A cor real pode variar conforme a tinta, a superfície e a iluminação.</figcaption>
        </figure>
        <div className="visualizer-controls">
          <div className="color-palette" role="group" aria-label="Cores disponíveis para a fachada">
            {paintColors.map((color, index) => (
              <button
                key={color.name}
                type="button"
                className="color-swatch"
                aria-label={color.name}
                aria-pressed={index === (colorIndex ?? 0)}
                title={color.name}
                style={{ '--swatch': color.value } as CSSProperties}
                onClick={() => setColorIndex(index)}
              />
            ))}
          </div>
          <p className="visualizer-current" aria-live="polite">{current.name}</p>
          <a href={whatsapp(message)} className="btn btn-dark" target="_blank" rel="noopener noreferrer">
            <span className="visualizer-cta-icon"><WhatsappLogo size={19} aria-hidden="true" /></span> Conversar sobre minha casa
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <div className="footer-brand">
          <div className="footer-logo"><img src={art.logo} alt="" width="324" height="250" loading="lazy" /></div>
          <div>
            <p><strong>{business.brand}</strong></p>
            <p>Capricho e cuidado em cada pintura</p>
          </div>
        </div>
        <div className="footer-location">
          <p>{business.coverage} · {business.hoursDisplay}.</p>
          <a href={business.maps} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" /> {business.address.streetAddress}</a>
        </div>
        <div className="footer-social">
          <a href={whatsapp(business.messages.default)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${business.phoneDisplay}`}><WhatsappLogo size={21} aria-hidden="true" /> {business.phoneDisplay}</a>
          <a href={business.instagram} target="_blank" rel="noopener noreferrer" aria-label={`Instagram da ${business.brand}`}><InstagramLogo size={22} aria-hidden="true" /></a>
        </div>
        <p className="footer-legal">© {new Date().getFullYear()} {business.brand}. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}

export default function LowerSections() {
  return (
    <>
      <Differentials />
      <Reviews />
      <ColorVisualizer />
    </>
  )
}
