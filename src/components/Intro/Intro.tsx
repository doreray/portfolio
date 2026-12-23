
import './Intro.css'

function Intro() {
  return (
    <section className="intro" id="intro">
      <p className="eyebrow">Software Engineer</p>
      <h1>Lam <em>Pham</em></h1>
      <p className="intro-copy">
        I'm a software engineer with experience in <strong>full-stack
        development</strong> and <strong>enterprise applications</strong>.
        I've co-founded a startup, worked on large-scale software, and
        led a student organization as president. I enjoy building
        things, solving technical challenges, and bringing ideas to life.
      </p>
      <div className="intro-actions">
        <a className="explore-link" href="#about">About me <span>↓</span></a>
        <a className="explore-link" href="#projects">View projects <span>↓</span></a>
      </div>
    </section>
  )
}

export default Intro
