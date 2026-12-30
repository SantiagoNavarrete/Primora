import { useEffect, useRef, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import './App.css'

const whatsappMessage = encodeURIComponent('Hola, quiero pedir yerba Primora')
const contacts = [
  { name: 'Gabriela', phone: '5492604823408' },
  { name: 'Andrea', phone: '5492604320692' },
]

function WhatsAppChoices({ isOpen, onClose, panelRef }) {
  return (
    <div
      className={`whatsapp-popover${isOpen ? ' is-open' : ''}`}
      id="whatsapp-choices"
      role="dialog"
      aria-label="Elegí con quién hacer tu pedido"
      aria-hidden={!isOpen}
      inert={!isOpen}
      ref={panelRef}
    >
      <div className="popover-heading">
        <p>¿Con quién hablamos?</p>
        <button
          type="button"
          className="popover-close"
          onClick={onClose}
          aria-label="Cerrar esta lista de contactos"
        >
          <svg aria-hidden="true" viewBox="0 0 20 20">
            <path d="m5 5 10 10M15 5 5 15" />
          </svg>
        </button>
      </div>
      <div className="contact-options">
        {contacts.map(({ name, phone }) => (
          <a
            href={`https://wa.me/${phone}?text=${whatsappMessage}`}
            key={name}
            rel="noreferrer"
            target="_blank"
          >
            <span>{name}</span>
            <svg aria-hidden="true" viewBox="0 0 20 20">
              <path d="M4 10h11m-5-5 5 5-5 5" />
            </svg>
          </a>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [whatsappOpen, setWhatsappOpen] = useState(false)
  const panelRef = useRef(null)
  const contentRef = useRef(null)
  const floatingButtonRef = useRef(null)
  const heroButtonRef = useRef(null)
  const contactButtonRef = useRef(null)
  const lastTriggerRef = useRef(null)

  useEffect(() => {
    if (!whatsappOpen) return undefined

    panelRef.current?.querySelector('a')?.focus()

    const handlePointerDown = (event) => {
      const target = event.target
      if (
        panelRef.current?.contains(target) ||
        floatingButtonRef.current?.contains(target) ||
        heroButtonRef.current?.contains(target) ||
        contactButtonRef.current?.contains(target)
      ) {
        return
      }

      setWhatsappOpen(false)
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setWhatsappOpen(false)
        lastTriggerRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [whatsappOpen])

  useEffect(() => {
    const sections = contentRef.current?.querySelectorAll('[data-reveal]')
    if (
      !sections?.length ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const toggleWhatsapp = (triggerRef) => {
    lastTriggerRef.current = triggerRef.current
    setWhatsappOpen((isOpen) => !isOpen)
  }

  const closeWhatsapp = (restoreFocus = false) => {
    setWhatsappOpen(false)
    if (restoreFocus) lastTriggerRef.current?.focus()
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark brand-intro" href="#inicio" aria-label="Primora, volver al inicio">
          PRIMORA<span aria-hidden="true">.</span>
        </a>
        <p className="header-note">
          <span className="header-dot" aria-hidden="true" />
          Desde San Rafael, Mendoza
        </p>
        <a className="header-link" href="#contacto">
          Hablemos <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main ref={contentRef}>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span>Una pausa bien nuestra</span></p>
            <h1 className="hero-slogan" id="hero-title">
              Yerba
              <br />
              sin apuro<span className="title-period">.</span>
            </h1>
            <p className="hero-description">
              Un mate para bajar un cambio, compartir la ronda y disfrutar el
              momento como viene.
            </p>
            <button
              className="button button-light hero-cta"
              type="button"
              onClick={() => toggleWhatsapp(heroButtonRef)}
              ref={heroButtonRef}
              aria-haspopup="dialog"
              aria-expanded={whatsappOpen}
              aria-controls="whatsapp-choices"
            >
              Pedir por WhatsApp
              <span className="button-arrow" aria-hidden="true">↗</span>
            </button>
            <div className="hero-caption">
              <span className="caption-line" aria-hidden="true" />
              Agroecológica · Estacionamiento natural en barbacuá
            </div>
          </div>
          <div className="hero-art hero-photo">
            <div className="photo-frame">
              <img
                src="/primora.jpg"
                alt="Envases de PRIMORA en papel kraft con etiqueta verde"
                width="1103"
                height="1426"
                fetchPriority="high"
                decoding="async"
                onError={(event) => {
                  event.currentTarget.hidden = true
                  event.currentTarget.parentElement?.classList.add('photo-unavailable')
                }}
              />
              <div
                className="photo-placeholder"
                role="img"
                aria-label="Espacio reservado para la foto del envase de PRIMORA"
              >
                <span>PRIMORA</span>
                <strong>Yerba sin apuro</strong>
                <small>San Rafael · Mendoza</small>
              </div>
            </div>
            <p className="photo-caption">
              <span>El gusto de ir despacio</span>
              <span className="caption-star" aria-hidden="true">✳</span>
            </p>
          </div>
          <span className="hero-orbit orbit-one" aria-hidden="true" />
          <span className="hero-orbit orbit-two" aria-hidden="true" />
        </section>

        <section className="difference section-shell" data-reveal id="distinta" aria-labelledby="difference-title">
          <div className="section-intro">
            <p className="eyebrow eyebrow-dark">Lo simple, bien hecho</p>
            <h2 id="difference-title">
              ¿Qué tiene de
              <br />
              <span>distinta?</span>
            </h2>
            <p className="intro-copy">
              Hay cosas que llevan su tiempo. Esta yerba también.
            </p>
          </div>
          <div className="difference-cards">
            <article className="difference-card card-agro">
              <span className="card-index">01 / ORIGEN</span>
              <span className="card-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path d="M24 39V22m0 9c-9 0-14-6-14-15 9 0 14 5 14 15Zm0-6c0-9 5-14 14-14 0 9-5 14-14 14Z" />
                </svg>
              </span>
              <h3>Agroecológica</h3>
              <p>
                Una manera de producir que busca cuidar la tierra y respetar sus
                ciclos. Para que cada mate también se sienta bien.
              </p>
              <span className="card-bottom">Cuidar el suelo es parte del camino.</span>
            </article>
            <article className="difference-card card-barbacua">
              <span className="card-index">02 / PROCESO</span>
              <span className="card-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48">
                  <path d="M24 40c-8 0-13-5-13-12 0-5 4-9 8-12-.2 4 1 6 3 7 0-8 6-14 10-17-1 8 5 12 5 21 0 8-5 13-13 13Z" />
                  <path d="M24 36c-3 0-5-2-5-5 0-2 2-4 4-6 0 3 2 4 3 5 2-2 2-4 2-5 2 2 3 4 3 6 0 3-3 5-7 5Z" />
                </svg>
              </span>
              <h3>Barbacuá</h3>
              <p>
                Estacionamiento natural y secado barbacuá: un proceso pausado
                que le da a la yerba su carácter y un aroma ahumadito.
              </p>
              <span className="card-bottom">El tiempo también es un ingrediente.</span>
            </article>
          </div>
        </section>

        <section className="mate-guide" data-reveal id="como-cebar" aria-labelledby="guide-title">
          <div className="guide-inner">
            <div className="guide-heading">
              <p className="eyebrow">La ronda empieza acá</p>
              <h2 id="guide-title">
                Un buen mate
                <br />
                <span>va sin apuro.</span>
              </h2>
              <p className="guide-lead">
                Unos pasos sencillos para que la primera cebada salga como te
                gusta.
              </p>
              <div className="temperature-note">
                <span aria-hidden="true">≈</span>
                <p><strong>75–80 °C</strong><br />Agua caliente, nunca hervida.</p>
              </div>
            </div>
            <ol className="steps-list">
              <li>
                <span className="step-number">01</span>
                <div>
                  <h3>Llená el mate</h3>
                  <p>Hasta tres cuartas partes con yerba.</p>
                </div>
              </li>
              <li>
                <span className="step-number">02</span>
                <div>
                  <h3>Hacé lugar</h3>
                  <p>Tapalo, incliná y sacudí suave para acomodarla.</p>
                </div>
              </li>
              <li>
                <span className="step-number">03</span>
                <div>
                  <h3>Agua tibia primero</h3>
                  <p>Volcá un poquito en la parte más baja y esperá.</p>
                </div>
              </li>
              <li>
                <span className="step-number">04</span>
                <div>
                  <h3>Cebá y disfrutá</h3>
                  <p>Agregá agua a 75–80 °C, siempre cerca de la bombilla.</p>
                </div>
              </li>
            </ol>
          </div>
          <span className="guide-decoration" aria-hidden="true">P</span>
        </section>

        <section className="contact-section" data-reveal id="contacto" aria-labelledby="contact-title">
          <div className="contact-stamp" aria-hidden="true">
            <span>HECHO PARA</span>
            <strong>la ronda</strong>
            <span>CON CALMA · MZA</span>
          </div>
          <p className="eyebrow eyebrow-dark">Del sur mendocino, con cariño</p>
          <h2 id="contact-title">
            La pava ya
            <br />
            <span>está sonando.</span>
          </h2>
          <p className="contact-copy">
            Somos Gabriela y Andrea. Estamos en San Rafael y nos encanta
            acercarte PRIMORA.
          </p>
          <button
            className="button button-green"
            type="button"
            onClick={() => toggleWhatsapp(contactButtonRef)}
            ref={contactButtonRef}
            aria-haspopup="dialog"
            aria-expanded={whatsappOpen}
            aria-controls="whatsapp-choices"
          >
            Escribinos por WhatsApp
            <span className="button-arrow" aria-hidden="true">↗</span>
          </button>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-wordmark" href="#inicio">PRIMORA<span>.</span></a>
        <p>Yerba sin apuro. Desde San Rafael, Mendoza.</p>
        <a className="back-top" href="#inicio">Volver arriba ↑</a>
      </footer>

      <div className="whatsapp-widget">
        <WhatsAppChoices
          isOpen={whatsappOpen}
          onClose={() => closeWhatsapp(true)}
          panelRef={panelRef}
        />
        <button
          className="floating-whatsapp"
          type="button"
          onClick={() => toggleWhatsapp(floatingButtonRef)}
          ref={floatingButtonRef}
          aria-label={whatsappOpen ? 'Cerrar opciones de WhatsApp' : 'Pedir PRIMORA por WhatsApp'}
          aria-haspopup="dialog"
          aria-expanded={whatsappOpen}
          aria-controls="whatsapp-choices"
        >
          <FaWhatsapp aria-hidden="true" size={32} />
        </button>
      </div>
    </>
  )
}

export default App
