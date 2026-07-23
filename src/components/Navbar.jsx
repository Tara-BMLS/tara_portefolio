import { useState, useEffect } from 'react'

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('accueil')

  const navLinks = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'apropos', label: 'À propos' },
    { id: 'competences', label: 'Compétences' },
    { id: 'formation', label: 'Formation' },
    { id: 'projets', label: 'Projets' },
    { id: 'contact', label: 'Contact' }
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.pageYOffset > 50)

      const sections = document.querySelectorAll('section[id]')
      const scrollPos = window.pageYOffset + 150

      sections.forEach(section => {
        const top = section.offsetTop
        const height = section.offsetHeight
        const id = section.getAttribute('id')

        if (scrollPos >= top && scrollPos < top + height) {
          setActiveSection(id)
        }
      })
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (e, id) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      const navHeight = document.querySelector('.navbar')?.offsetHeight || 80
      window.scrollTo({
        top: element.offsetTop - navHeight - 20,
        behavior: 'smooth'
      })
    }
    setMenuOpen(false)
  }

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <a href="#accueil" className="nav-logo" onClick={(e) => handleNavClick(e, 'accueil')}>
            ITB<span>.</span>
          </a>

          <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
            {navLinks.map(link => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={activeSection === link.id ? 'active' : ''}
                onClick={(e) => handleNavClick(e, link.id)}
              >
                {link.label}
              </a>
            ))}
            <a href="/admin" className="nav-admin-link">
              <i className="fas fa-lock"></i> Admin
            </a>
          </div>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label="Changer le thème"
            >
              <i className={theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'}></i>
            </button>
            <button
              className="nav-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <i className={menuOpen ? 'fas fa-times' : 'fas fa-bars'}></i>
            </button>
          </div>
        </div>
      </nav>
      {menuOpen && <div className="nav-overlay active" onClick={() => setMenuOpen(false)}></div>}
    </>
  )
}
