import { useState } from 'react'
import './Header.css'

const logoUrl = new URL('../../assets/images/lam.svg', import.meta.url).href
const gitHubLogo = new URL('../../assets/images/icons/GitHub.svg', import.meta.url).href
const linkedInLogo = new URL('../../assets/images/icons/LinkedIn.png', import.meta.url).href
const instagramLogo = new URL('../../assets/images/icons/Instagram.svg', import.meta.url).href

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault()
    setMenuOpen(false)
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="site-header">
      <a
        className="wordmark"
        href="#intro"
        onClick={(event) => scrollToSection(event, 'intro')}
        aria-label="Home"
      >
        <span className="logo">
          <img src={logoUrl} alt="" />
        </span>
        <span>Lam Pham</span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="#intro" onClick={(event) => scrollToSection(event, 'intro')}>Home</a>
        <a href="#about" onClick={(event) => scrollToSection(event, 'about')}>About</a>
        <a href="#stack" onClick={(event) => scrollToSection(event, 'stack')}>My Stack</a>
        <a href="#experience" onClick={(event) => scrollToSection(event, 'experience')}>Experience</a>
        <a href="#projects" onClick={(event) => scrollToSection(event, 'projects')}>Projects</a>
      </nav>
      <button
        type="button"
        className="mobile-menu-button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu-open' : ''}`}>
        <nav aria-label="Mobile navigation">
          <a href="#intro" onClick={(event) => scrollToSection(event, 'intro')}>Home</a>
          <a href="#about" onClick={(event) => scrollToSection(event, 'about')}>About</a>
          <a href="#stack" onClick={(event) => scrollToSection(event, 'stack')}>My Stack</a>
          <a href="#experience" onClick={(event) => scrollToSection(event, 'experience')}>Experience</a>
          <a href="#projects" onClick={(event) => scrollToSection(event, 'projects')}>Projects</a>
        </nav>
        <div className="mobile-menu-footer">
          <div className="mobile-socials">
            <a href="https://github.com/doreray" target="_blank" rel="noreferrer" aria-label="GitHub">
              <img src={gitHubLogo} alt="" />
            </a>
            <a href="https://www.linkedin.com/in/hoanglam025" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <img src={linkedInLogo} alt="" />
            </a>
            <a href="https://www.instagram.com/doreray52/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <img src={instagramLogo} alt="" />
            </a>
          </div>
          <a className="mobile-email" href="mailto:hoanglam042@gmail.com">hoanglam042@gmail.com</a>
        </div>
      </div>
    </header>
  )
}

export default Header
