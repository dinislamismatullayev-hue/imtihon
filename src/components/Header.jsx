import React, { useState } from 'react'

const NAV_LINKS = [
  { label: 'О БРЕНДЕ', href: '#about' },
  { label: 'ПРОДУКЦИИ', href: '#products' },
  { label: 'ПРЕИМУЩЕСТВА', href: '#features' },
  { label: 'ОТКРЫТЬ КЛУБ', href: '#open-club' },
  { label: 'КОНТАКТЫ', href: '#contacts' },
]

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-8">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 shrink-0">
          <svg width="34" height="28" viewBox="0 0 34 28" fill="none" aria-hidden="true">
            <path d="M0 28L17 0L34 28H22L17 19L12 28H0Z" fill="#01AEE7" />
          </svg>
          <span className="font-heading text-2xl font-bold tracking-wide text-[#1a1a1a]">
            TRUE
          </span>
        </a>

        {/* Nav */}
        <nav className="hidden flex-1 justify-center lg:flex">
          <ul className="flex items-center gap-6 font-heading text-[13px] font-medium text-[#1a1a1a]">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="transition-colors hover:text-brand-blue"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right side */}
        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-2 text-sm font-medium text-[#1a1a1a]">
            <span aria-hidden="true">🇷🇺</span>
            <a href="tel:+998906066666" className="hover:text-brand-blue">
              +998 (90) 606-66-66
            </a>
          </div>
          <a
            href="#contacts"
            className="rounded-sm bg-brand-blue px-5 py-2 font-heading text-[13px] font-semibold text-white transition-colors hover:bg-[#0192c2]"
          >
            ОСТАВИТЬ ЗАЯВКУ
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="flex h-9 w-9 items-center justify-center lg:hidden"
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
            <path d="M0 1H22M0 8H22M0 15H22" stroke="#1a1a1a" strokeWidth="2" />
          </svg>
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <nav className="border-t border-gray-100 px-4 py-3 lg:hidden">
          <ul className="flex flex-col gap-3 font-heading text-sm font-medium text-[#1a1a1a]">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contacts"
            className="mt-4 block rounded-sm bg-brand-blue px-5 py-2 text-center font-heading text-[13px] font-semibold text-white"
          >
            ОСТАВИТЬ ЗАЯВКУ
          </a>
        </nav>
      )}
    </header>
  )
}

export default Header
