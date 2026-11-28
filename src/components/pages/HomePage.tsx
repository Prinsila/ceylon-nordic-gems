import { Newsletter } from '../Newsletter'
import { GemstonesPage } from './GemstonesPage'
import type { Category, Product } from '../../types'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 20 20" fill="none">
      <path d="M3 10h13m-5-5 5 5-5 5" />
    </svg>
  )
}

type HomePageProps = {
  products: Product[]
  categories: Category[]
  onAddToCart: () => void
}

export function HomePage({ products, categories, onAddToCart }: HomePageProps) {
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> NATURE, CUT AND UNCUT</p>
          <h1>Earth’s colour,<br />held in a <em>stone.</em></h1>
          <p className="hero-description">
            Discover natural gemstones selected for their colour, character, and the stories held within.
          </p>
          <a className="button button-dark" href="#/gemstones">
            Explore gemstones <ArrowIcon />
          </a>
          <div className="hero-note">
            <span className="note-star">✳</span>
            <span>Natural stones.<br />Each one unique.</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1613843351058-1dd06fda7c02?auto=format&fit=crop&w=1600&q=90"
            alt="Loose faceted blue topaz gemstone on a pale surface"
          />
          <div className="hero-image-caption">
            <span>01 / 04</span>
            <span>COLOUR STUDY NO. 01 — BLUE TOPAZ</span>
          </div>
          <div className="floating-gem" aria-hidden="true">
            <span>FORMED BY NATURE</span>
            <span>FOUND IN STONE</span>
            <span className="floating-star">✳</span>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Our commitments">
        <div><span className="trust-symbol">✳</span> Natural gemstones</div>
        <span className="trust-divider" />
        <div><span className="trust-symbol">◌</span> Selected for character</div>
        <span className="trust-divider" />
        <div><span className="trust-symbol">⌁</span> Loose stones, no settings</div>
      </section>
      <GemstonesPage
        products={products}
        categories={categories}
        onAddToCart={onAddToCart}
        compact
      />
      <Newsletter />
    </>
  )
}
