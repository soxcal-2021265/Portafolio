import './Education.css'

const education = [
  {
    title: 'Prácticas de Desarrollo Web y Aprendizaje en Programación',
    institution: 'Entorno educativo y profesional',
    period: '2026',
    description:
      'Desarrollo de aplicaciones robustas y escalables a petición del cliente, junto con la creación de proyectos comunitarios para la institución.',
  },
  {
    title: 'Pre-Prácticas de Desarrollo Web y Aprendizaje en Programación',
    institution: 'Entorno educativo',
    period: '2025 - 2026',
    description:
      'Práctica constante con HTML, CSS, JavaScript, control de versiones, buenas prácticas de estructura y creación de interfaces.',
  },
  {
    title: 'Aprendizaje de Desarrollo',
    institution: 'Entorno educativo',
    period: '2024 - 2025',
    description:
      'Desarrollo de aplicaciones para resolver necesidades concretas, aplicando lógica, validaciones, organización de archivos y presentación visual.',
  },
]

export default function Education() {
  return (
    <section id="educacion" className="education section-padding">
      <div className="section-header">
        <h2 className="section-title">Educación</h2>
      </div>

      <div className="timeline-single">
        <div className="timeline">
          {education.map((item, i) => (
            <div key={i} className="timeline-item card">
              <div className="timeline-dot" />
              <div className="timeline-content">
                <span className="timeline-period">{item.period}</span>
                <h4 className="timeline-title">{item.title}</h4>
                <p className="timeline-institution">{item.institution}</p>
                <p className="timeline-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
