export const sectionRoutes = {
  home: '/',
  skills: '/skills',
  projects: '/projects',
  education: '/education',
  experience: '/experience',
  contact: '/contact',
}

export const routeSections = Object.fromEntries(
  Object.entries(sectionRoutes).map(([section, path]) => [path, section]),
)

export function getSectionFromPath(pathname) {
  return routeSections[pathname] || 'home'
}

export function getPathFromSection(section) {
  return sectionRoutes[section] || '/'
}

export function scrollToSection(section, behavior = 'smooth') {
  const element = document.getElementById(section)

  if (!element) return

  const offset = section === 'home' ? 0 : 82
  const top = element.getBoundingClientRect().top + window.scrollY - offset

  window.scrollTo({
    behavior,
    top: Math.max(top, 0),
  })
}

export function navigateToSection(section) {
  const path = getPathFromSection(section)

  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path)
  }

  scrollToSection(section)
}
