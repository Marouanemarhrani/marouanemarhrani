import { useLanguage } from '../context/LanguageContext'
import { profile } from '../data/portfolioData'
import { navigateToSection, sectionRoutes } from '../lib/navigation'

const footerLinks = [
  { label: 'skills', section: 'skills' },
  { label: 'projects', section: 'projects' },
  { label: 'experience', section: 'experience' },
  { label: 'contact', section: 'contact' },
]

function Footer() {
  const { t } = useLanguage()
  const emailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}&su=${encodeURIComponent('Portfolio contact')}`

  return (
    <footer>
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 rounded-[2rem] border border-blue-200/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <a
              className="inline-flex items-center gap-3"
              href={sectionRoutes.home}
              onClick={(event) => {
                event.preventDefault()
                navigateToSection('home')
              }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-sm font-black text-white shadow-lg shadow-blue-950/30">
                MM
              </span>
              <span>
                <span className="block font-black text-white">{profile.name}</span>
                <span className="mt-1 block text-sm text-blue-100/55">{profile.targetRole}</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-6 text-blue-100/55">
              {t.footer.description}
            </p>
          </div>

          <nav className="flex flex-wrap gap-3 text-sm font-bold text-blue-100/70">
            {footerLinks.map((link) => (
              <a
                className="rounded-full border border-blue-200/10 bg-white/[0.04] px-4 py-2 transition-colors hover:border-blue-300/30 hover:bg-white/10 hover:text-white"
                href={sectionRoutes[link.section]}
                key={link.section}
                onClick={(event) => {
                  event.preventDefault()
                  navigateToSection(link.section)
                }}
              >
                {t.nav[link.label]}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-sm text-blue-100/45 sm:flex-row sm:items-center">
          <p>© 2026 {profile.name}. {t.footer.rights}</p>
          <div className="flex flex-wrap gap-4">
            <a className="transition hover:text-white" href={emailLink} rel="noreferrer" target="_blank">
              {profile.email}
            </a>
            <a className="transition hover:text-white" href={profile.github} rel="noreferrer" target="_blank">
              GitHub
            </a>
            <a className="transition hover:text-white" href={profile.linkedin} rel="noreferrer" target="_blank">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
