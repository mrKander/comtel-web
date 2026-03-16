'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ComtelLogo } from '../brand/ComtelLogo';
import { Container } from './Container';

const navigation = [
  { href: '/', label: 'Главная' },
  { href: '/services', label: 'Услуги' },
  { href: '/cases', label: 'Проекты' },
  { href: '/about', label: 'О компании' },
  { href: '/contacts', label: 'Контакты' },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 860) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <Container className="site-header__inner">
        <div className="site-header__left">
          <Link href="/" className="site-header__brand" aria-label="КОМТЕЛ — на главную" onClick={closeMenu}>
            <ComtelLogo size={40} textSize="sm" />
          </Link>

          <span className="site-header__mobile-tagline" aria-hidden="true">
            Безопасность • ИТ • Связь
          </span>
        </div>

        <div className="site-header__desktop">
          <nav className="site-header__nav" aria-label="Основная навигация">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="site-header__link">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__contacts site-header__contacts--desktop">
            <a href="tel:+73452696363" className="site-header__phone">
              +7 (3452) 69-63-63
            </a>
          </div>

          <Link href="/contacts" className="site-header__cta">
            Связаться
          </Link>
        </div>

        <button
          type="button"
          className={`site-header__burger${isMenuOpen ? ' site-header__burger--active' : ''}`}
          aria-label={isMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>
      </Container>

      <div
        id="mobile-navigation"
        className={`site-header__mobile${isMenuOpen ? ' site-header__mobile--open' : ''}`}
      >
        <Container className="site-header__mobile-inner">
          <nav className="site-header__mobile-nav" aria-label="Мобильная навигация">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="site-header__mobile-link" onClick={closeMenu}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__contacts site-header__contacts--mobile">
            <a href="tel:+73452696363" className="site-header__phone">
              +7 (3452) 69-63-63
            </a>
            <a href="tel:+73452690033" className="site-header__phone">
              +7 (3452) 69-00-33
            </a>
          </div>

          <Link href="/contacts" className="site-header__cta site-header__cta--mobile" onClick={closeMenu}>
            Связаться
          </Link>
        </Container>
      </div>
    </header>
  );
}
