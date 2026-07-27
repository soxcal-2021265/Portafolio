import './Hero.css'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-content">
        <p className="hero-greeting">Hola, soy</p>
        <h1 className="hero-name">Sebastián</h1>
        <h2 className="hero-title">Desarrollador Web backend/frontend</h2>
        <p className="hero-phrase">
          &ldquo;Explorando el universo del código, un commit a la vez&rdquo;
        </p>
        <div className="hero-buttons">
          <button
            className="hero-cta primary"
            onClick={() =>
              document
                .getElementById('proyectos')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Ver Proyectos
          </button>
          <button
            className="hero-cta secondary"
            onClick={() =>
              document
                .getElementById('sobre-mi')
                ?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Conóceme
          </button>
        </div>
      </div>


    </section>
  )
}
