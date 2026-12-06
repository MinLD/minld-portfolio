export const mainNavigation = [
  { labelKey: 'nav.home', section: 'home' },
  { labelKey: 'nav.about', section: 'about' },
  { labelKey: 'nav.resume', section: 'resume' },
  { labelKey: 'nav.projects', section: 'projects' },
  { labelKey: 'nav.gallery', section: 'gallery' },
]

export const footerNavigation = mainNavigation.map(item =>
  item.section === 'about' ? { ...item, labelKey: 'nav.aboutMe' } : item,
)
