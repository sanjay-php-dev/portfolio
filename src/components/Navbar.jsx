import { useState, useEffect } from 'react'

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
    { id: 'portfolio', label: 'Projects' },
  ]

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-active', mobileMenu)

    return () => {
      document.body.classList.remove('mobile-nav-active')
    }
  }, [mobileMenu])

  useEffect(() => {
    const handleScroll = () => {
      let current = 'hero'

      const sections = [...navLinks, { id: 'contact' }]

      sections.forEach(({ id }) => {
        const section = document.getElementById(id)

        if (section && section.getBoundingClientRect().top <= 200) {
          current = id
        }
      })

      setActiveSection(current)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      id="header"
      className="header d-flex align-items-center fixed-top"
    >
      <div className="container-fluid container-xl position-relative d-flex align-items-center">

        {/* Logo */}
        <a
          href="#hero"
          className="logo d-flex align-items-center me-auto"
          onClick={() => setMobileMenu(false)}
        >
          <h1 className="sitename">Sanjay Khakhadiya</h1>
        </a>

        {/* Navigation */}
        <nav id="navmenu" className="navmenu">
          <ul>
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={activeSection === id ? 'active' : ''}
                  onClick={() => setMobileMenu(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle */}
          <i
            className={`mobile-nav-toggle d-xl-none bi ${
              mobileMenu ? 'bi-x' : 'bi-list'
            }`}
            role="button"
            tabIndex={0}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenu}
            onClick={() => setMobileMenu(!mobileMenu)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setMobileMenu(!mobileMenu)
              }
            }}
          ></i>
        </nav>

        {/* Contact Button */}
        <a
          className="btn-getstarted"
          href="#contact"
          onClick={() => setMobileMenu(false)}
        >
          Contact
        </a>

      </div>
    </header>
  )
}

export default Header