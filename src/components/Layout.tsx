import { useEffect, useState, type PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Menu, X } from 'lucide-react'
import { navItems, portfolio, withBase } from '../data/portfolio'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Tahmeer Naqvi home">
          <span className="brand-mark">TN</span>
          <span className="brand-copy">
            <strong>Tahmeer Naqvi</strong>
            <small>Software Architect</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) =>
            item.href.startsWith('/#') ? (
              <a key={item.label} href={withBase(item.href)}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to={item.href}>
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <button
          className="menu-button"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.label} href={withBase(item.href)} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <Link to="/" className="footer-brand">
            {portfolio.name}
          </Link>
          <p>Backend systems, cloud architecture, and pragmatic engineering leadership.</p>
        </div>
        <div className="footer-right">
          <div className="social-links">
            <a href={`mailto:${portfolio.email}`} aria-label="Email Tahmeer">
              <Mail size={19} />
            </a>
            <a
              href={portfolio.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="Tahmeer on LinkedIn"
            >
              <span className="linkedin-glyph" aria-hidden="true">in</span>
            </a>
          </div>
          <span>© 2026 {portfolio.name}</span>
        </div>
      </div>
    </footer>
  )
}

export function Layout({ children }: PropsWithChildren) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  )
}
