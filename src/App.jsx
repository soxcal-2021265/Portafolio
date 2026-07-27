import SideNav from './components/SideNav/SideNav'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Education from './components/Education/Education'
import Projects from './components/Projects/Projects'
import Footer from './components/Footer/Footer'
import './App.css'

export default function App() {
  return (
    <>
      <SideNav />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Projects />
      </main>
      <Footer />
    </>
  )
}
