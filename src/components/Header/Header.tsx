import './Header.css'

const logoUrl = new URL('../../assets/images/lam.svg', import.meta.url).href

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#intro" aria-label="Home">
        <span className="logo">
          <img src={logoUrl} alt="" />
        </span>
        <span>Lam Pham</span>
      </a>
      <nav aria-label="Primary navigation">
        <a href="#intro">Home</a>
        <a href="#about">About</a>
        <a href="#stack">My Stack</a>
        <a href="#experience">Experience</a>
        <a href="#projects">Projects</a>
      </nav>
    </header>
  )
}

export default Header
