
import './About.css'
import headshot from '../../assets/images/Headshot_square.jpg'
import gitHubLogo from '../../assets/images/icons/GitHub.svg'
import linkedInLogo from '../../assets/images/icons/LinkedIn.png'
import instagramLogo from '../../assets/images/icons/Instagram.svg'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-photo">
        <img src={headshot} alt="Hoang Lam Pham" />
      </div>

      <div className="about-details">
        <p className="eyebrow">ABOUT ME</p>

        <dl className="about-facts">
          <div>
            <dt>Name</dt>
            <dd>Hoang Lam Pham <span>(Lam Pham)</span></dd>
          </div>
          <div>
            <dt>Education</dt>
            <dd>Michigan State University</dd>
          </div>
          <div>
            <dt>Degree</dt>
            <dd>B.S. in Computer Science</dd>
          </div>
          <div>
            <dt>Concentration</dt>
            <dd>Software Engineering</dd>
          </div>
          <div className="socials-row">
            <dt>Socials</dt>
            <dd>
              <div className="social-links">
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
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}

export default About
