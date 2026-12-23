import './Stack.css'

const iconUrls = {
  React: new URL('../../assets/images/icons/Frontend/logos-react.svg', import.meta.url).href,
  TypeScript: new URL('../../assets/images/icons/Frontend/logos-typescript-icon.svg', import.meta.url).href,
  JavaScript: new URL('../../assets/images/icons/Frontend/logos-javascript.svg', import.meta.url).href,
  Angular: new URL('../../assets/images/icons/Frontend/logos-angular-icon.svg', import.meta.url).href,
  HTML: new URL('../../assets/images/icons/Frontend/logos-html-5.svg', import.meta.url).href,
  CSS: new URL('../../assets/images/icons/Frontend/logos-css-3.svg', import.meta.url).href,
  Java: new URL('../../assets/images/icons/Backend/logos-java.svg', import.meta.url).href,
  'C++': new URL('../../assets/images/icons/Backend/logos-c-plusplus.svg', import.meta.url).href,
  Python: new URL('../../assets/images/icons/Backend/logos-python.svg', import.meta.url).href,
  'Node.js': new URL('../../assets/images/icons/Backend/logos-nodejs-icon-alt.svg', import.meta.url).href,
  Flask: new URL('../../assets/images/icons/Backend/logos-flask.svg', import.meta.url).href,
  'ASP.NET Core': new URL('../../assets/images/icons/Backend/logos-dotnet.svg', import.meta.url).href,
  MySQL: new URL('../../assets/images/icons/Database/logos-mysql-icon.svg', import.meta.url).href,
  SQLite: new URL('../../assets/images/icons/Database/logos-sqlite.svg', import.meta.url).href,
  Firebase: new URL('../../assets/images/icons/Database/logos-firebase-icon.svg', import.meta.url).href,
  Git: new URL('../../assets/images/icons/Tools/logos-git-icon.svg', import.meta.url).href,
  Docker: new URL('../../assets/images/icons/Tools/logos-docker-icon.svg', import.meta.url).href,
  Jira: new URL('../../assets/images/icons/Tools/logos-jira.svg', import.meta.url).href,
  Postman: new URL('../../assets/images/icons/Tools/logos-postman-icon.svg', import.meta.url).href,
  Maven: new URL('../../assets/images/icons/Tools/logos-maven.svg', import.meta.url).href,
  Figma: new URL('../../assets/images/icons/Tools/logos-figma.svg', import.meta.url).href,
} as Record<string, string>

const groups = [
  {
    name: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Angular', 'HTML', 'CSS'],
  },
  {
    name: 'Backend',
    items: ['Java', 'C++', 'Python', 'Node.js', 'Flask', 'ASP.NET Core'],
  },
  {
    name: 'Database',
    items: ['MySQL', 'SQLite', 'Firebase'],
  },
  {
    name: 'Tools',
    items: ['Git', 'Docker', 'Jira', 'Postman', 'Maven', 'Figma'],
  },
]

function Stack() {
  return (
    <section className="stack" id="stack">
      <div className="stack-heading">
        <p className="eyebrow">Capabilities / Toolkit</p>
        <h2>My Stack</h2>
      </div>

      <div className="stack-grid">
        {groups.map((group) => (
          <article className="stack-category" key={group.name}>
            <h3>{group.name}</h3>
            <ul>
              {group.items.map((item) => (
                <li
                  key={item}
                  className={
                    item === 'Flask' || item === 'Maven' || item === 'SQLite'
                      ? 'stack-item--light-icon'
                      : undefined
                  }
                >
                  <img src={iconUrls[item]} alt="" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Stack
