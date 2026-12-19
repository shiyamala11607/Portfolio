import { MoonIcon, PrinterIcon, SunIcon } from './Icons'

interface NavbarProps {
  initials: string
  name: string
  theme: 'light' | 'dark'
  onToggleTheme: () => void
  onPrint: () => void
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
]

export function Navbar({
  initials,
  name,
  theme,
  onToggleTheme,
  onPrint,
}: NavbarProps) {
  return (
    <header className="navbar no-print">
      <div className="navbar-inner container">
        <a href="#about" className="brand" aria-label={`${name} portfolio home`}>
          <span className="brand-monogram">{initials}</span>
          <span className="brand-name">{name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <MoonIcon className="icon-sm" />
            ) : (
              <SunIcon className="icon-sm" />
            )}
          </button>

          <button type="button" className="btn btn-primary btn-sm" onClick={onPrint}>
            <PrinterIcon className="icon-sm" />
            <span>Resume PDF</span>
          </button>
        </div>
      </div>
    </header>
  )
}
