import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { siteData } from '../data/portfolio';
import { CloseIcon, MenuIcon, MoonIcon, SunIcon } from './Icons';

export function Header({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  const sectionHref = (id) => (isHome ? `#${id}` : `/#${id}`);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-brand" onClick={closeMenu}>
          {siteData.name}
        </Link>

        <div className="header-controls">
          <nav className="site-nav" aria-label="Primary">
            <ul className="site-nav__links">
              <li>
                <a className="site-nav__link" href={sectionHref('work')}>
                  Work
                </a>
              </li>
              <li>
                <a className="site-nav__link" href={sectionHref('skills')}>
                  Skills
                </a>
              </li>
              <li>
                <a className="site-nav__link" href={sectionHref('about')}>
                  About
                </a>
              </li>
              <li>
                <a className="site-nav__link" href={sectionHref('contact')}>
                  Contact
                </a>
              </li>
              <li>
                <a
                  className="site-nav__link site-nav__link--accent"
                  href={siteData.cv.href}
                >
                  {siteData.cv.label}
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
            }
            title={
              theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
            }
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile primary"
        hidden={!menuOpen}
      >
        <div className="container">
          <ul className="mobile-nav__links">
            <li>
              <a
                className="mobile-nav__link"
                href={sectionHref('work')}
                onClick={closeMenu}
              >
                Work
              </a>
            </li>
            <li>
              <a
                className="mobile-nav__link"
                href={sectionHref('skills')}
                onClick={closeMenu}
              >
                Skills
              </a>
            </li>
            <li>
              <a
                className="mobile-nav__link"
                href={sectionHref('about')}
                onClick={closeMenu}
              >
                About
              </a>
            </li>
            <li>
              <a
                className="mobile-nav__link"
                href={sectionHref('contact')}
                onClick={closeMenu}
              >
                Contact
              </a>
            </li>
            <li>
              <a
                className="mobile-nav__link"
                href={siteData.cv.href}
                onClick={closeMenu}
              >
                {siteData.cv.label}
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
