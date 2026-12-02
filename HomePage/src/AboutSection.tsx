type TimelineEntry = { period: string; title: string; place: string; description?: string }

const education: TimelineEntry[] = [
  { period: '2024 – 2027', title: 'Bachelor in Informatics', place: 'University of Bergen', description: 'Computer technology track (datateknologi). Expected to finish in summer 2027.' },
  { period: '2020 – 2023', title: 'High school', place: 'Bergen Private Gymnas', description: 'General studies (studiespesialisering).' },
]

const experience: TimelineEntry[] = [
  { period: '2026 – present', title: 'Part-time sales associate', place: 'Elkjøp Askøy', description: '' },
  { period: '2024 – present', title: 'Part-time sales associate', place: 'Elkjøp Fyllingsdalen', description: '' },
  { period: '2024 – 2026', title: 'On-call substitute and child supervisor', place: 'Apeltun Primary School' },
  { period: '2023 – 2024', title: 'Military service', place: 'Norwegian Armed Forces', description: 'Recruit training at Madla, then military guard at Værnes Garrison.' },
  { period: '2022 – 2023', title: 'On-call substitute and child supervisor', place: 'Kleppe Primary School' },
]

const skills = [
  { group: 'Programming', items: ['Java', 'Python', 'C', 'JavaScript', 'TypeScript'] },
  { group: 'Web & data', items: ['React', 'HTML', 'CSS', 'Vite', 'FastAPI', 'REST APIs', 'SQLite', 'Google OAuth', 'OpenID Connect (OIDC)', 'PDF processing'] },
  { group: 'AI', items: ['AI integration', 'Gemini API', 'Deepseek API', 'TypeSafe AI'] },
  { group: 'Testing & deploy', items: ['pytest', 'Vitest', 'Playwright', 'Docker'] },
  { group: 'Tools', items: ['Adobe', 'Office', 'Blender'] },
]

const languages = [
  { name: 'Norwegian', level: 'Strong, spoken and written' },
  { name: 'English', level: 'Strong, spoken and written' },
  { name: 'Spanish', level: 'Basic' },
]

function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="about-timeline">
      {entries.map((entry) => (
        <li key={`${entry.period}-${entry.place}`}>
          <span className="about-period">{entry.period}</span>
          <div>
            <h4>{entry.title} <span>· {entry.place}</span></h4>
            {entry.description && <p>{entry.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

export default function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="about-inner">
        <div className="about-content">
          <h2 id="about-heading">A bit about me<span>.</span></h2>
          <p className="about-lead">Hi, I’m Felix. I study informatics at the University of Bergen and work part-time at Elkjøp, where I built the reporting tool my colleagues use every day. Most of what I build starts with a problem I have myself.</p>
          <a className="work-link" href="/Felix-Johannessen-CV.pdf" target="_blank" rel="noopener noreferrer">Download my CV (PDF, Norwegian) <span aria-hidden="true">↗</span></a>

          <div className="about-now">
            <h3>Currently</h3>
            <p>Learning C# and .NET to build my next project, which is in the prototyping phase. Focusing on ASP.NET Core and Entity Framework.</p>
            <time dateTime="2026-12">Updated Dec 2026</time>
          </div>

          <div className="about-cv">
            <div>
              <div className="about-block">
                <h3>Education</h3>
                <Timeline entries={education} />
              </div>
              <div className="about-block">
                <h3>Work</h3>
                <Timeline entries={experience} />
              </div>
            </div>
            <div>
              <div className="about-block">
                <h3>Skills</h3>
                <dl className="about-skills">
                  {skills.map((group) => (
                    <div key={group.group} className="stack-row">
                      <dt>{group.group}</dt>
                      <dd>
                        <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="about-block">
                <h3>Languages</h3>
                <dl className="about-languages">
                  {languages.map((language) => (
                    <div key={language.name}>
                      <dt>{language.name}</dt>
                      <dd>{language.level}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          <div className="about-more">
            <div>
              <h3>Why programming?</h3>
              <p>I like being able to take an idea and build it myself. There’s a lot to figure out along the way, but that’s part of what I enjoy about it.</p>
            </div>
            <div>
              <h3>Other interests</h3>
              <p>Outside of coding, I lift weights, practice guitar, walk my dog, and spend time on photography, video, and 3D design in Blender.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
