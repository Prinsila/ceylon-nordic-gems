import { useState } from 'react'

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className={diagonal ? 'icon icon-diagonal' : 'icon'}
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" />
      )}
    </svg>
  )
}

type HeaderProps = {
  cartCount: number
  activeRoute: string
}

export function Header({ cartCount, activeRoute }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <>
      <div className="announcement">
        <span>Complimentary shipping on gemstone orders over €150</span>
        <a href="#/about">
          A little more about us <ArrowIcon diagonal />
        </a>
      </div>

      <header className="site-header">
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <a className="wordmark" href="#/" aria-label="Ceylon Nordic Gems home">
          <span className="wordmark-mark">C<span>·</span>N</span>
          <span className="wordmark-name">CEYLON NORDIC GEMS</span>
        </a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a className={activeRoute === '/' ? 'is-active' : undefined} href="#/" onClick={() => setMenuOpen(false)}>Home</a>
          <a className={activeRoute === '/gemstones' ? 'is-active' : undefined} href="#/gemstones" onClick={() => setMenuOpen(false)}>Gemstones</a>
          <a className={activeRoute === '/about' ? 'is-active' : undefined} href="#/about" onClick={() => setMenuOpen(false)}>About</a>
          <a className={activeRoute === '/craft' ? 'is-active' : undefined} href="#/craft" onClick={() => setMenuOpen(false)}>The craft</a>
          <a className={activeRoute === '/contact' ? 'is-active' : undefined} href="#/contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <div className="header-actions">
          <a className="header-link" href="#/gemstones">Search</a>
          <button
            type="button"
            className="cart-button"
            aria-label={`Gemstone bag, ${cartCount} items`}
            aria-expanded={cartOpen}
            aria-controls="cart-popover"
            onClick={() => setCartOpen((open) => !open)}
          >
            Gem bag <span className="cart-count">{cartCount}</span>
          </button>
          {cartOpen && (
            <div className="cart-popover" id="cart-popover" role="status">
              <p>{cartCount === 0 ? 'Your gem bag is waiting.' : `${cartCount} ${cartCount === 1 ? 'gemstone' : 'gemstones'} in your bag.`}</p>
              <a href="#/gemstones" onClick={() => setCartOpen(false)}>
                {cartCount === 0 ? 'Browse gemstones' : 'Continue exploring'} <ArrowIcon />
              </a>
            </div>
          )}
        </div>
      </header>
    </>
  )
}
