import { Link } from 'react-router'
import { useStore } from '../../context/useStore'
import type { HomeProduct } from '../../data/homeData'

export function ProductCard({ product }: { product: HomeProduct }) {
  const { addToCart, toggleWishlist, wishlistIds } = useStore()
  const isWishlisted = wishlistIds.includes(product.id)

  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-white transition hover:-translate-y-1 hover:shadow-lg">
      <Link
        aria-label={`View ${product.name}`}
        className="flex h-52 items-center justify-center bg-[#faf9f6] p-5"
        to={`/products/${product.slug}`}
      >
        <img
          alt={product.name}
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          src={product.image}
        />
      </Link>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          {product.category}
        </p>
        <h3 className="mt-2 min-h-12 font-heading text-base font-semibold leading-6 text-heading">
          <Link className="transition hover:text-primary" to={`/products/${product.slug}`}>
            {product.name}
          </Link>
        </h3>
        <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
          <p className="font-semibold text-heading">${product.price.toFixed(2)}</p>
          <Link
            className="text-sm font-semibold text-primary transition hover:text-primary-dark"
            to={`/products/${product.slug}`}
          >
            View details <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-3 flex gap-2">
          <button
            className="flex-1 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-muted"
            disabled={product.stock === 0}
            onClick={() => addToCart(product.id)}
            type="button"
          >
            {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
          </button>
          <button
            aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={isWishlisted}
            className={`flex h-9 w-10 items-center justify-center rounded-lg border transition ${
              isWishlisted
                ? 'border-primary bg-primary/5 text-primary'
                : 'border-border text-body hover:border-primary hover:text-primary'
            }`}
            onClick={() => toggleWishlist(product.id)}
            type="button"
          >
            <svg aria-hidden="true" className="h-5 w-5" fill={isWishlisted ? 'currentColor' : 'none'} viewBox="0 0 24 24">
              <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  )
}
