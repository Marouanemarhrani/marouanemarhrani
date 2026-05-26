import { Download } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/portfolioData'
import { navigateToSection, sectionRoutes } from '../lib/navigation'

const navItems = [
  { label: 'home', section: 'home' },
  { label: 'skills', section: 'skills' },
  { label: 'projects', section: 'projects' },
  { label: 'education', section: 'education' },
  { label: 'experience', section: 'experience' },
  { label: 'contact', section: 'contact' },
]

function Navbar() {
  const { switchLanguage, t } = useLanguage()

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between">
        <a
          className="text-xl font-black tracking-tight text-white"
          href={sectionRoutes.home}
          onClick={(event) => {
            event.preventDefault()
            navigateToSection('home')
          }}
        >
          MM
        </a>

        <div className="hidden items-center gap-1 rounded-full border border-blue-200/15 bg-black/25 p-1 shadow-2xl shadow-black/20 backdrop-blur-xl md:flex">
          {navItems.map((item) => (
            <a
              className="rounded-full px-5 py-2 text-sm font-bold text-blue-100/70 transition-colors hover:bg-blue-500/15 hover:text-blue-300"
              href={sectionRoutes[item.section]}
              key={item.section}
              onClick={(event) => {
                event.preventDefault()
                navigateToSection(item.section)
              }}
            >
              {t.nav[item.label]}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            className="inline-flex h-10 items-center rounded-full border border-blue-200/15 bg-black/25 px-4 text-xs font-black text-blue-100 shadow-xl shadow-black/20 backdrop-blur-xl transition-colors hover:border-blue-400/40 hover:bg-blue-500/15"
            onClick={switchLanguage}
            type="button"
          >
            {t.langLabel}
          </button>
          <a
            className="inline-flex h-10 items-center gap-2 rounded-full border border-blue-200/15 bg-black/25 px-4 text-xs font-black text-blue-100 shadow-xl shadow-black/20 backdrop-blur-xl transition-colors hover:border-blue-400/40 hover:bg-blue-500/15"
            download
            href={profile.cvPath}
            rel="noreferrer"
            target="_blank"
          >
            <Download size={15} />
            <span className="hidden sm:inline">{t.nav.download}</span>
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
