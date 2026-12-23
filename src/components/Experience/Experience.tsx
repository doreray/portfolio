import './Experience.css'

const experienceLogos = {
  'Delta Dental of Michigan': new URL('../../assets/images/icons/Experience/DeltaDental.jpg', import.meta.url).href,
  'Michigan State University Residential & Hospitality Services': new URL('../../assets/images/icons/Experience/MSU.svg.webp', import.meta.url).href,
  Ricefield: new URL('../../assets/images/icons/Experience/Ricefield.svg', import.meta.url).href,
  'Vietnamese Culture Union': new URL('../../assets/images/icons/Experience/VCU.png', import.meta.url).href,
}

const experience = [
  {
    company: 'Delta Dental of Michigan',
    role: 'Application Development Intern',
    time: 'August 2026 - Present',
  },
  {
    company: 'Michigan State University Residential & Hospitality Services',
    role: 'Student Info Tech Assistant',
    time: 'January 2024 - July 2026',
  },
  {
    company: 'Ricefield',
    role: 'Co-Founder & Chief Technology Officer',
    time: 'September 2024 - October 2025',
  },
  {
    company: 'Vietnamese Culture Union',
    role: 'President',
    time: 'September 2023 - July 2026',
  },
]

function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="experience-heading">
        <p className="eyebrow">Career / Leadership</p>
        <h2>My Experience</h2>
      </div>

      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-entry" key={`${item.company}-${item.role}`}>
            <div
              className={`company-logo${item.company === 'Delta Dental of Michigan' ? ' company-logo--wide' : ''}${item.company === 'Michigan State University Residential & Hospitality Services' ? ' company-logo--msu' : ''}`}
              aria-label={`${item.company} logo`}
            >
              <img src={experienceLogos[item.company as keyof typeof experienceLogos]} alt="" />
            </div>
            <div className="experience-copy">
              <h3>{item.role}</h3>
              <p className="experience-company">{item.company}</p>
            </div>
            <time>{item.time}</time>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience
