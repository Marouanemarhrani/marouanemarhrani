import { useEffect } from 'react'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { getPathFromSection, getSectionFromPath, scrollToSection } from './lib/navigation'

const sections = ['home', 'skills', 'projects', 'education', 'experience', 'contact']

function App() {
  useEffect(() => {
    const syncScrollWithPath = () => {
      window.requestAnimationFrame(() => {
        scrollToSection(getSectionFromPath(window.location.pathname), 'auto')
      })
    }

    syncScrollWithPath()
    window.addEventListener('popstate', syncScrollWithPath)

    return () => window.removeEventListener('popstate', syncScrollWithPath)
  }, [])

  useEffect(() => {
    let ticking = false

    const updatePathOnScroll = () => {
      if (ticking) return

      ticking = true
      window.requestAnimationFrame(() => {
        let currentSection = 'home'

        for (let index = sections.length - 1; index >= 0; index -= 1) {
          const section = sections[index]
          const element = document.getElementById(section)

          if (element && element.getBoundingClientRect().top <= 120) {
            currentSection = section
            break
          }
        }

        const nextPath = getPathFromSection(currentSection)

        if (window.location.pathname !== nextPath) {
          window.history.replaceState({}, '', nextPath)
        }

        ticking = false
      })
    }

    window.addEventListener('scroll', updatePathOnScroll, { passive: true })
    updatePathOnScroll()

    return () => window.removeEventListener('scroll', updatePathOnScroll)
  }, [])

  return (
    <div className="min-h-screen overflow-hidden bg-[#050816] text-gray-900">
      <Navbar />
      <main className="portfolio-background">
        <Hero />
        <Skills />
        <Projects />
        <Education />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
