'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

function Header() {
  const pathname = usePathname()

  return (
    <header className="header">
      <div className="header__container">
        <Link href="/" className="header__logo">
          🎬
        </Link>

        <nav className="header__nav">
          <Link
            href="/"
            className={
              pathname === '/'
                ? 'header__link header__link--active'
                : 'header__link'
            }
          >
            Главная
          </Link>

          <Link
            href="/favorites"
            className={
              pathname === '/favorites'
                ? 'header__link header__link--active'
                : 'header__link'
            }
          >
            Избранное
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header