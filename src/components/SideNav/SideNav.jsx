import { useState, useEffect } from 'react'
import './SideNav.css'

const sections = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre Mí' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'educacion', label: 'Educación' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
]

export default function SideNav() {
  const [active, setActive] = useState('inicio')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      { threshold: 0.2, rootMargin: '-80px 0px -40% 0px' }
    )

    sections.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="side-nav">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          className={`side-dot ${active === id ? 'active' : ''}`}
          onClick={() => scrollTo(id)}
          aria-label={label}
        >
          <span className="dot-core" />
          <span className="dot-label">{label}</span>
        </button>
      ))}
    </nav>
  )
}
