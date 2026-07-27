import './About.css'

export default function About() {
  return (
    <section id="sobre-mi" className="about section-padding">
      <div className="section-header">
        <h2 className="section-title">Sobre Mí</h2>
      </div>

      <div className="about-grid">
        <div className="about-description card">
          <h3>¿Quién soy?</h3>
          <p>
            Soy un desarrollador en formación con mentalidad práctica y un enfoque
            en construir experiencias digitales que se sientan profesionales. Tengo
            un gusto por los detalles visuales, porque un buen producto no solo
            funciona bien, sino que también se ve bien. Me interesa crear
            soluciones claras, rápidas y fáciles de usar, aprendiendo de cada
            proyecto y mejorando constantemente mi forma de resolver problemas.
          </p>
          <div className="about-goals">
            <h4>Metas Y Aspiraciones</h4>
            <ul>
              <li>Crecer como developer full stack y dominar las mejores prácticas del desarrollo web</li>
              <li>Construir proyectos que combinen orden técnico con una presentación visual impecable</li>
              <li>Aportar a proyectos open source que generen impacto real</li>
              <li>Seguir aprendiendo nuevas tecnologías y frameworks que amplíen mis capacidades</li>
            </ul>
          </div>
        </div>

        <div className="about-data card">
          <h3>Datos Personales</h3>
          <div className="data-list">
            <div className="data-item">
              <span className="data-icon">&#9734;</span>
              <div>
                <span className="data-label">Nombre</span>
                <span className="data-value">Sebastián André Oxcal Florian</span>
              </div>
            </div>
            <div className="data-item">
              <span className="data-icon">&#9733;</span>
              <div>
                <span className="data-label">Título</span>
                <span className="data-value">Desarrollador web backend/frontend</span>
              </div>
            </div>
            <div className="data-item">
              <span className="data-icon">&#9742;</span>
              <div>
                <span className="data-label">Contacto</span>
                <span className="data-value">sebastianandreflorian@gmail.com</span>
              </div>
            </div>
            <div className="data-item">
              <span className="data-icon">&#9881;</span>
              <div>
                <span className="data-label">Experiencia</span>
                <span className="data-value">1 año como desarrollador web</span>
              </div>
            </div>
            <div className="data-item">
              <span className="data-icon">&#9998;</span>
              <div>
                <span className="data-label">Estado actual</span>
                <span className="data-value">Formación diversificado</span>
              </div>
            </div>
            <div className="data-item">
              <span className="data-icon">&#127758;</span>
              <div>
                <span className="data-label">Ubicación</span>
                <span className="data-value">Guatemala</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
