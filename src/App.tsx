import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { HomePage } from './components/pages/HomePage'
import { GemstonesPage } from './components/pages/GemstonesPage'
import { AboutPage } from './components/pages/AboutPage'
import { CraftPage } from './components/pages/CraftPage'
import { ContactPage } from './components/pages/ContactPage'
import type { Category, Product } from './types'

const products: Product[] = [
  {
    id: 1,
    name: 'Sky Blue Topaz',
    detail: 'Natural topaz · Faceted · 3.2 ct',
    price: '€ 320',
    category: 'Topaz',
    badge: 'Collector favourite',
    image:
      'https://images.unsplash.com/photo-1613843351058-1dd06fda7c02?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 2,
    name: 'Deep Red Garnet',
    detail: 'Natural garnet · Loose stones · 2.4 ct',
    price: '€ 280',
    category: 'Garnet',
    image:
      'https://images.unsplash.com/photo-1705575490492-4e91fd97bbb4?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 3,
    name: 'Lavender Amethyst',
    detail: 'Natural amethyst · Faceted · 4.1 ct',
    price: '€ 190',
    category: 'Amethyst',
    badge: 'New arrival',
    image:
      'https://images.unsplash.com/photo-1705575531401-7aafdfc0a3bc?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 4,
    name: 'Blue Tanzanite',
    detail: 'Natural tanzanite · Emerald cut · 1.8 ct',
    price: '€ 640',
    category: 'Tanzanite',
    image:
      'https://images.unsplash.com/photo-1605821771565-35e0d046a2fb?auto=format&fit=crop&w=900&q=85',
  },
]

const categories: Category[] = ['All gemstones', 'Topaz', 'Garnet', 'Amethyst', 'Tanzanite']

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

function App() {
  const [cartCount, setCartCount] = useState(0)
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || '/')

  useEffect(() => {
    const handleRouteChange = () => {
      setRoute(window.location.hash.slice(1) || '/')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', handleRouteChange)
    return () => window.removeEventListener('hashchange', handleRouteChange)
  }, [])

  function renderPage() {
    switch (route) {
      case '/gemstones':
        return (
          <GemstonesPage
            products={products}
            categories={categories}
            onAddToCart={() => setCartCount((count) => count + 1)}
          />
        )
      case '/about':
        return <AboutPage />
      case '/craft':
        return <CraftPage />
      case '/contact':
        return <ContactPage />
      default:
        return (
          <HomePage
            products={products}
            categories={categories}
            onAddToCart={() => setCartCount((count) => count + 1)}
          />
        )
    }
  }

  return (
    <>
      <Header cartCount={cartCount} activeRoute={route} />
      <main>{renderPage()}</main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#/">
          <span className="wordmark-mark">C<span>·</span>N</span>
          <span className="wordmark-name">CEYLON NORDIC GEMS</span>
        </a>
        <span className="footer-note">A closer look at nature.</span>
        <div className="footer-links">
          <a href="#/about">Our story</a>
          <a href="#/contact">Contact <ArrowIcon diagonal /></a>
          <span>© {new Date().getFullYear()} Ceylon Nordic Gems</span>
        </div>
      </footer>
    </>
  )
}

export default App
