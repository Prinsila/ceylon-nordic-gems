import { useState } from 'react'
import type { Category, Product } from '../../types'
import { ProductCard } from '../ProductCard'

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 20 20" fill="none">
      <path d="M3 10h13m-5-5 5 5-5 5" />
    </svg>
  )
}

type GemstonesPageProps = {
  products: Product[]
  categories: Category[]
  onAddToCart: () => void
  compact?: boolean
}

export function GemstonesPage({
  products,
  categories,
  onAddToCart,
  compact = false,
}: GemstonesPageProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All gemstones')
  const [savedProducts, setSavedProducts] = useState<number[]>([])
  const visibleProducts =
    activeCategory === 'All gemstones'
      ? products
      : products.filter((product) => product.category === activeCategory)

  function toggleSaved(id: number) {
    setSavedProducts((saved) =>
      saved.includes(id) ? saved.filter((item) => item !== id) : [...saved, id],
    )
  }

  return (
    <section className="collection section-wrap" id="collection">
      <div className="section-heading">
        <div>
          <p className="eyebrow">FROM THE EARTH, WITH CHARACTER</p>
          <h2>
            {compact
              ? <>Gemstones in their <em>own element.</em></>
              : <>The gemstone <em>collection.</em></>}
          </h2>
        </div>
        {compact && (
          <a className="text-link desktop-link" href="#/gemstones">
            Explore all gemstones <ArrowIcon />
          </a>
        )}
      </div>
      <div className="collection-toolbar">
        <div className="category-list" role="group" aria-label="Filter by gemstone">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={activeCategory === category ? 'category-button is-active' : 'category-button'}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <span className="product-count">0{visibleProducts.length} GEMSTONES</span>
      </div>
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isSaved={savedProducts.includes(product.id)}
            onToggleSaved={toggleSaved}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
      {compact && (
        <a className="button button-outline mobile-collection-link" href="#/gemstones">
          View all gemstones <ArrowIcon />
        </a>
      )}
    </section>
  )
}
