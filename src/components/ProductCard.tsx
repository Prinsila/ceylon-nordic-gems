import type { Product } from '../types'

function HeartIcon() {
  return (
    <svg aria-hidden="true" className="icon" viewBox="0 0 20 20" fill="none">
      <path d="M17.3 4.7a4.1 4.1 0 0 0-5.8 0L10 6.2 8.5 4.7a4.1 4.1 0 1 0-5.8 5.8l1.5 1.5L10 18l5.8-6 1.5-1.5a4.1 4.1 0 0 0 0-5.8Z" />
    </svg>
  )
}

type ProductCardProps = {
  product: Product
  isSaved: boolean
  onToggleSaved: (id: number) => void
  onAddToCart: (id: number) => void
}

export function ProductCard({
  product,
  isSaved,
  onToggleSaved,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          className={isSaved ? 'save-button is-saved' : 'save-button'}
          type="button"
          aria-label={`${isSaved ? 'Remove' : 'Save'} ${product.name} ${isSaved ? 'from' : 'to'} wishlist`}
          aria-pressed={isSaved}
          onClick={() => onToggleSaved(product.id)}
        >
          <HeartIcon />
        </button>
        <button
          type="button"
          className="quick-add"
          onClick={() => onAddToCart(product.id)}
        >
          Add gemstone <span>+</span>
        </button>
      </div>
      <div className="product-meta">
        <div>
          <h3>{product.name}</h3>
          <p>{product.detail}</p>
        </div>
        <span className="product-price">{product.price}</span>
      </div>
    </article>
  )
}
