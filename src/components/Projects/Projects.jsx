import './Projects.css'
import gastro from '../../assets/Gastro.png'
import banco from '../../assets/banco.png'
import ahorcado from '../../assets/Ahorcado.png'

const projects = [
  {
    title: 'GastroManager',
    description:
      'GastroManager digitaliza la gestión completa de un restaurante: menús, inventario, pedidos, reservaciones y eventos, todo en una sola plataforma con app web y móvil.',
    skills: ['Node.js + Express', 'PostgreSQL', 'React+Vite', 'MongoDB', 'Cloudinary', 'Docker'],
    github: 'https://github.com/ecujcuj-2024028/Restaurant-Management-System.git',
    url: 'https://restaurant-management-system-fronte-psi.vercel.app/login',
    image: gastro,
    color: '#7c3aed',
  },
  {
    title: 'BankManager',
    description:
      'BankManager permite gestionar usuarios, cuentas, transacciones, productos financieros y autenticación segura, con app web para administración y app móvil para que los clientes hagan sus operaciones desde el celular.',
    skills: ['Node.js + Express', 'PostgreSQL', 'React+Vite', 'MongoDB', 'Cloudinary', 'Docker', 'Argon2'],
    github: 'https://github.com/jsanta-2024254/bank-management-system.git',
    url: 'https://bank-management-system-fawn.vercel.app/login',
    image: banco,
    color: '#06b6d4',
  },
  {
    title: 'Ahorcado',
    description:
      'Juego del Ahorcado con login, donde adivinas una palabra con ayuda de pistas antes de agotar tiempo o intentos.',
    skills: ['JavaEE', 'HTML', 'CSS', 'Maven', 'MySQL', 'JavaScript'],
    github: 'https://github.com/soxcal-2021265/Ahorcado.git',
    url: null,
    image: ahorcado,
    color: '#a855f7',
  },
]

function ProjectCard({ project }) {
  return (
    <div className="project-card card">
      <div
        className="project-screenshot"
        style={{ '--project-color': project.color }}
      >
        {project.image ? (
          <img src={project.image} alt={project.title} className="project-image" />
        ) : (
          <div className="screenshot-placeholder">
            <div className="screenshot-bar">
              <span className="dot red" />
              <span className="dot yellow" />
              <span className="dot green" />
            </div>
            <div className="screenshot-content">
              <div className="screenshot-lines">
                <span className="line" style={{ width: '60%' }} />
                <span className="line" style={{ width: '80%' }} />
                <span className="line" style={{ width: '45%' }} />
                <span className="line" style={{ width: '70%' }} />
                <span className="line" style={{ width: '55%' }} />
              </div>
              <div className="screenshot-label">{project.title}</div>
            </div>
          </div>
        )}
      </div>

      <div className="project-info">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-skills">
          {project.skills.map((skill) => (
            <span key={skill} className="project-skill-tag">
              {skill}
            </span>
          ))}
        </div>
        <div className="project-links">
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link demo"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Visualizar proyecto
            </a>
          )}
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="project-link github"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            Repositorio
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="projects section-padding">
      <div className="section-header">
        <h2 className="section-title">Proyectos</h2>
        <p className="section-subtitle">
          Aplicaciones y proyectos que he construido
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}
