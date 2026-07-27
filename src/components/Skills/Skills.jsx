import { useState } from 'react'
import './Skills.css'

const skills = [
  { name: 'HTML / CSS', level: 90, color: '#e34f26', icon: '<>' },
  { name: 'JavaScript', level: 80, color: '#f7df1e', icon: 'JS' },
  { name: 'React', level: 72, color: '#61dafb', icon: 'Re' },
  { name: 'Git / GitHub', level: 70, color: '#f05032', icon: 'Gh' },
  { name: 'Node.js', level: 62, color: '#339933', icon: 'No' },
  { name: 'SQL/NoSQL', level: 90, color: '#47a248', icon: 'Mg' },
]

const orbits = [
  { radius: 100, duration: 14, delay: 0 },
  { radius: 135, duration: 18, delay: -3 },
  { radius: 170, duration: 22, delay: -7 },
  { radius: 205, duration: 26, delay: -12 },
  { radius: 240, duration: 30, delay: -5 },
  { radius: 275, duration: 34, delay: -18 },
]

export default function Skills() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="habilidades" className="skills section-padding">
      <div className="section-header">
        <h2 className="section-title">Habilidades</h2>
        <p className="section-subtitle">
          Tecnologías y herramientas que domino
        </p>
      </div>

      <div className="orbital-system">
        <div className="orbital-core">
          <span>Skills</span>
        </div>

        {skills.map((skill, i) => {
          const { radius, duration, delay } = orbits[i]
          const planetSize = Math.round(skill.level * 0.5 + 14)
          const isActive = selected === i

          return (
            <div
              key={skill.name}
              className={`orbit ${isActive ? 'orbit--paused' : ''}`}
              style={{
                '--orbit-size': `${radius}px`,
                '--orbit-duration': `${duration}s`,
                '--orbit-delay': `${delay}s`,
              }}
            >
              <div className="orbit-ring" />
              <div
                className={`skill-planet ${isActive ? 'skill-planet--active' : ''}`}
                style={{
                  '--planet-size': `${planetSize}px`,
                  '--planet-color': skill.color,
                }}
                onClick={() => setSelected(isActive ? null : i)}
              >
                <div className="planet-body">
                  <span className="planet-icon">{skill.icon}</span>
                </div>
                <div className="planet-tooltip">
                  <span className="tooltip-name">{skill.name}</span>
                  <span className="tooltip-level">{skill.level}%</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="skills-mobile">
        {skills.map((skill) => (
          <div key={skill.name} className="skill-card card">
            <div className="skill-card-head">
              <span
                className="skill-card-icon"
                style={{ '--planet-color': skill.color }}
              >
                {skill.icon}
              </span>
              <div className="skill-card-info">
                <span className="skill-card-name">{skill.name}</span>
                <span className="skill-card-level" style={{ color: skill.color }}>
                  {skill.level}%
                </span>
              </div>
            </div>
            <div className="skill-card-bar">
              <div
                className="skill-card-bar-fill"
                style={{
                  '--fill-width': `${skill.level}%`,
                  '--fill-color': skill.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
