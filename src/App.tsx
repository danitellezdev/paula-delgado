import './App.css'

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#inicio" aria-label="Paula Delgado, inicio">
          <span className="wordmark__initials" aria-hidden="true">PD</span>
          <span className="wordmark__label">Paula Delgado<br />Arquitecta</span>
        </a>
        <nav className="site-nav" aria-label="Navegación principal">
          <a href="#inicio">Inicio</a>
          <a href="#sobre-mi">Sobre mí</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="hero__copy">
            <p className="eyebrow"><span className="eyebrow__dot" aria-hidden="true" />Arquitectura e interiorismo</p>
            <h1 id="hero-title">Paula<span>Delgado</span></h1>
            <a className="hero__link" href="#sobre-mi">
              Descubrir su mirada <span aria-hidden="true">↘</span>
            </a>
          </div>
          <div className="hero__art" aria-hidden="true">
            <div className="hero__art-frame">
              <span className="hero__art-number">01</span>
              <span className="hero__art-mark">PD</span>
            </div>
            <span className="hero__art-caption">Paula Delgado · Arquitecta</span>
          </div>
        </section>

        <section className="about" id="sobre-mi" aria-labelledby="about-title">
          <div className="about__label"><span>01</span> Sobre mí</div>
          <div className="about__copy">
            <h2 id="about-title">Paula Delgado</h2>
            <p>Entiende la arquitectura como un equilibrio entre técnica, diseño y sensibilidad, combinando funcionalidad y estética.</p>
            <p>Graduada en Fundamentos de Arquitectura por la Universidad de Sevilla, complementó su formación con una experiencia académica en la Hochschule Luzern, en Suiza. Comenzó su trayectoria con prácticas en Marina Álvarez Arquitecta.</p>
            <p>Actualmente forma parte de MC Interiorismo Sevilla, donde participa en proyectos de arquitectura e interiorismo, planos, propuestas, selección de materiales y coordinación con proveedores.</p>
          </div>
        </section>
      </main>
    </>
  )
}

export default App