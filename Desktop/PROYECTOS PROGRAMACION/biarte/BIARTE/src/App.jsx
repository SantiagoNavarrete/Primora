import './App.css'

const services = [
  {
    title: 'Diseño gráfico',
    description:
      'Branding, piezas digitales y visuales creadas para comunicar con claridad y personalidad.',
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Packaging',
    description:
      'Diseño de envoltorios y presentaciones que hacen que un producto destaque en góndola.',
    image:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Imprenta',
    description:
      'Producción de alta calidad para materiales promocionales, editoriales y corporativos.',
    image:
      'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Papelería',
    description:
      'Sobres, tarjetas, cuadernos y piezas de comunicación con detalles que marcan diferencia.',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Gráfica',
    description:
      'Soluciones visuales para redes, publicidad, señaletica y campañas integradas.',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Serigrafía',
    description:
      'Piezas personalizadas y producciones en textiles y materiales para marca y merchandising.',
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
  },
]

const works = [
  {
    title: 'Packaging de productos',
    category: 'Packaging',
    image:
      'https://images.unsplash.com/photo-1528747045269-390fe33c19f2?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Tarjetas personales',
    category: 'Papelería',
    image:
      'https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Etiquetas',
    category: 'Imprenta',
    image:
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Folletos',
    category: 'Gráfica',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cartelería',
    category: 'Branding',
    image:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Identidad visual',
    category: 'Diseño',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Productos personalizados',
    category: 'Serigrafía',
    image:
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Serigrafía',
    category: 'Textil',
    image:
      'https://images.unsplash.com/photo-1528312635005-1c4d5a9f39b8?auto=format&fit=crop&w=900&q=80',
  },
]

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Trabajos', href: '#trabajos' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

function App() {
  const handleFormSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const nombre = formData.get('nombre')?.toString().trim() || 'Cliente'
    const telefono = formData.get('telefono')?.toString().trim() || 'Sin teléfono'
    const necesidad = formData.get('necesidad')?.toString().trim() || 'Consulta general'
    const mensaje = formData.get('mensaje')?.toString().trim() || 'Quiero más información.'

    const text = encodeURIComponent(
      `Hola bi-Arte, mi nombre es ${nombre}.\nTeléfono: ${telefono}\nNecesidad: ${necesidad}\nMensaje: ${mensaje}`,
    )

    window.open(`https://wa.me/5492604046131?text=${text}`, '_blank', 'noopener,noreferrer')
    event.currentTarget.reset()
  }

  return (
    <div className="page-shell">
      <a
        className="floating-whatsapp"
        href="https://wa.me/5492604046131"
        target="_blank"
        rel="noreferrer"
        aria-label="Consultar por WhatsApp"
      >
        WhatsApp
      </a>

      <header className="topbar" id="inicio">
        <div className="brand" aria-label="Bi-Arte home">
          <div className="brand-mark">bi</div>
          <span>bi-Arte</span>
        </div>

        <nav className="main-nav" aria-label="Navegación principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a
          className="primary-btn header-btn"
          href="https://wa.me/5492604046131"
          target="_blank"
          rel="noreferrer"
        >
          Consultar por WhatsApp
        </a>
      </header>

      <main>
        <section className="hero section">
          <div className="hero-copy">
            <p className="eyebrow">Diseño gráfico • Packaging • Impresión</p>
            <h1>Diseñamos ideas que se convierten en marca.</h1>
            <p className="lead">
              Diseño gráfico, packaging, impresión y soluciones gráficas para empresas y
              emprendimientos.
            </p>

            <div className="hero-actions">
              <a className="primary-btn" href="#trabajos">
                Ver nuestros trabajos
              </a>
              <a
                className="secondary-btn"
                href="https://wa.me/5492604046131"
                target="_blank"
                rel="noreferrer"
              >
                Consultar por WhatsApp
              </a>
            </div>

            <ul className="hero-tags" aria-label="Especialidades">
              <li>Branding</li>
              <li>Packaging</li>
              <li>Impresión</li>
              <li>Serigrafía</li>
            </ul>
          </div>

          <div className="hero-visual" aria-label="Mockups de trabajos gráficos">
            <div className="visual-card big-card">
              <div className="card-content">
                <span className="mini-label">Packaging</span>
                <strong>La identidad de tu producto</strong>
              </div>
            </div>
            <div className="visual-card snack-card">
              <span>Tarjetas</span>
            </div>
            <div className="visual-card tag-card">
              <span>Etiquetas</span>
            </div>
            <div className="visual-card poster-card">
              <span>Cartelería</span>
            </div>
          </div>
        </section>

        <section className="services section" id="servicios">
          <div className="section-heading">
            <p className="eyebrow">Servicios</p>
            <h2>Soluciones gráficas pensadas para crecer.</h2>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div
                  className="service-image"
                  style={{ backgroundImage: `url(${service.image})` }}
                  aria-label={service.title}
                ></div>
                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="works section" id="trabajos">
          <div className="section-heading">
            <p className="eyebrow">Nuestros trabajos</p>
            <h2>Proyectos que muestran cómo se ve una marca bien pensada.</h2>
          </div>

          <div className="masonry-grid">
            {works.map((work, index) => (
              <article
                className={`work-card card-${index + 1}`}
                key={work.title}
                style={{ backgroundImage: `linear-gradient(180deg, rgba(15,15,15,0.12), rgba(15,15,15,0.68)), url(${work.image})` }}
              >
                <div className="work-overlay">
                  <span>{work.category}</span>
                  <h3>{work.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cta-band section">
          <div className="cta-copy">
            <p className="eyebrow">Tu marca también merece verse bien.</p>
            <h2>Tu marca también merece verse bien.</h2>
            <p>
              Creamos piezas gráficas pensadas para que tu negocio se destaque, desde la
              identidad visual hasta el producto final.
            </p>
          </div>

          <a
            className="primary-btn"
            href="https://wa.me/5492604046131"
            target="_blank"
            rel="noreferrer"
          >
            Quiero consultar
          </a>
        </section>

        <section className="about section" id="nosotros">
          <div className="about-visual" aria-label="Taller de diseño gráfico">
            <div className="about-badge">Estudio • Taller • Producción</div>
          </div>

          <div className="about-copy">
            <p className="eyebrow">Sobre bi-Arte</p>
            <h2>Un estudio dedicado a hacer visible lo que querés comunicar.</h2>
            <p>
              En bi-Arte combinamos diseño, creatividad y producción gráfica para crear piezas
              que acompañen marcas, emprendimientos y proyectos personales con una mirada clara
              y profesional.
            </p>
            <p>
              Trabajamos con atención personalizada, entendiendo cada necesidad para entregar
              soluciones funcionales, originales y listas para salir al mundo.
            </p>

            <div className="about-points">
              <div>
                <strong>+10</strong>
                <span>Proyectos visuales</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Atención personalizada</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section" id="contacto">
          <div className="contact-info">
            <p className="eyebrow">Contacto</p>
            <h2>Hablemos de tu próxima pieza.</h2>
            <div className="contact-list">
              <a href="https://wa.me/5492604046131" target="_blank" rel="noreferrer">
                WhatsApp: 2604 046131
              </a>
              <a href="https://instagram.com/biarte26" target="_blank" rel="noreferrer">
                Instagram: @biarte26
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleFormSubmit}>
            <label>
              Nombre
              <input type="text" name="nombre" placeholder="Tu nombre" required />
            </label>
            <label>
              Teléfono
              <input type="tel" name="telefono" placeholder="Tu teléfono" required />
            </label>
            <label>
              ¿Qué necesitás?
              <input type="text" name="necesidad" placeholder="Ej: Packaging para mi marca" required />
            </label>
            <label>
              Mensaje
              <textarea name="mensaje" rows="5" placeholder="Contanos brevemente tu proyecto" required />
            </label>

            <button type="submit" className="primary-btn submit-btn">
              Enviar consulta
            </button>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <div className="brand" aria-label="Bi-Arte logo">
            <div className="brand-mark">bi</div>
            <span>bi-Arte</span>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <h3>Servicios</h3>
            <ul>
              <li>Diseño gráfico</li>
              <li>Packaging</li>
              <li>Imprenta</li>
            </ul>
          </div>

          <div>
            <h3>Instagram</h3>
            <a href="https://instagram.com/biarte26" target="_blank" rel="noreferrer">
              @biarte26
            </a>
          </div>

          <div>
            <h3>WhatsApp</h3>
            <a href="https://wa.me/5492604046131" target="_blank" rel="noreferrer">
              2604 046131
            </a>
          </div>
        </div>

        <p className="footer-tagline">
          Diseño • Packaging • Imprenta • Papelería • Gráfica • Serigrafía
        </p>
      </footer>
    </div>
  )
}

export default App
