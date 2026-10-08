import './PillNav.css'

const items = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' }
]

export default function PillNav() {
  return (
    <div className="pill-nav-container">
      <nav className="pill-nav" aria-label="Primary navigation">
        <a className="pill-logo" href="#hero" aria-label="Go to home">
          AK
        </a>

        <div className="pill-nav-items">
          {items.map((item) => (
            <a key={item.href} className="pill" href={item.href}>
              {item.label}
            </a>
          ))}
        </div>

        <div className="pill-nav-actions">
          <a className="pill-resume" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
            Resume
          </a>
        </div>
      </nav>
    </div>
  )
}
