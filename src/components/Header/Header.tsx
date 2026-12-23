import './Header.css'

const logoUrl = new URL('../../assets/images/lam.svg', import.meta.url).href

function Header() {
  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string,
  ) => {
    event.preventDefault()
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
    </header>
  )
}

export default Header
