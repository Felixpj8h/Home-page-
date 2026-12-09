const EMAIL = 'felixpj8h@gmail.com'

const links = [
  { label: 'GitHub', href: 'https://github.com/Felixpj8h' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/felix-johannessen-83bb85258/' },
  { label: 'CV (PDF)', href: '/Felix-Johannessen-CV.pdf' },
]

export default function ContactSection() {
  return (
    <footer className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="contact-inner">
        <h2 id="contact-heading">Contact</h2>
        <p className="contact-intro">Want to talk about a role or one of my projects? Email is the quickest way to reach me.</p>
        <a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <ul className="contact-links">
          {links.map((link) => (
            <li key={link.label}>
              <a className="work-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
            </li>
          ))}
        </ul>
        <div className="footer-bottom">
          {/* Pre-rendered at build time; the year updates with each build. */}
          <span suppressHydrationWarning>© {new Date().getFullYear()} Felix Johannessen</span>
          <a href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  )
}
