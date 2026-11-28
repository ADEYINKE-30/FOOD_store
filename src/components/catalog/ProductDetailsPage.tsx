import { Link, useParams } from 'react-router'
import { useStore } from '../../context/useStore'
import { homeCategories } from '../../data/homeData'
import { ProductCard } from './ProductCard'

export function ProductDetailsPage() {
  const { slug } = useParams()
  const { addToCart, products, productsLoading, toggleWishlist, wishlistIds } = useStore()
  const product = products.find((item) => item.slug === slug)

  if (!product) {
    return (
      <main className="mx-auto flex min-h-[55vh] max-w-[1600px] flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Product</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-heading">
          {productsLoading ? 'Loading product…' : 'Product not found'}
        </h1>
        {!productsLoading && <p className="mt-2 text-body">That item is not in the current catalog.</p>}
        <Link
          className="mt-6 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          to="/products"
        >
          Back to shop
        </Link>
      </main>
    )
  }

  const category = homeCategories.find((item) => item.name === product.category)
  const isWishlisted = wishlistIds.includes(product.id)
  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4)

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <Link className="transition hover:text-primary" to="/products">Shop</Link>
          {category && (
            <>
              <span aria-hidden="true" className="px-2">/</span>
              <Link className="transition hover:text-primary" to={`/category/${category.slug}`}>
                {category.name}
              </Link>
            </>
          )}
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">{product.name}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex min-h-[320px] items-center justify-center rounded-2xl border border-border bg-white p-8 sm:min-h-[440px]">
            <img
              alt={product.name}
              className="max-h-[400px] max-w-full object-contain"
              src={product.image}
            />
          </div>

          <section className="flex flex-col justify-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
              {product.category}
            </p>
            <h1 className="mt-2 font-heading text-3xl font-bold leading-tight text-heading sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-5 leading-7 text-body">{product.description}</p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-3xl font-bold text-heading">${product.price.toFixed(2)}</span>
              <span className="text-sm text-muted">current price</span>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
              <p className="font-semibold">Current availability</p>
              <p className="mt-1">Stock available: {product.stock}.</p>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-border py-5 text-sm">
              <div>
                <dt className="text-muted">Category</dt>
                <dd className="mt-1 font-medium text-heading">{product.category}</dd>
              </div>
              <div>
                <dt className="text-muted">Product reference</dt>
                <dd className="mt-1 font-medium text-heading">OF-{product.id.padStart(4, '0')}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                className="inline-flex items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:bg-muted"
                disabled={product.stock === 0}
                onClick={() => addToCart(product.id)}
                type="button"
              >
                {product.stock === 0 ? 'Out of stock' : 'Add to cart'}
              </button>
              <button
                aria-pressed={isWishlisted}
                className="inline-flex items-center justify-center rounded-xl border border-primary px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
                onClick={() => toggleWishlist(product.id)}
                type="button"
              >
                {isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              </button>
              <Link
                className="inline-flex items-center justify-center rounded-xl border border-border px-5 py-3 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                to={category ? `/category/${category.slug}` : '/products'}
              >
                More in this category
              </Link>
              <Link
                className="inline-flex items-center justify-center rounded-xl border border-border px-5 py-3 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                to="/products"
              >
                Back to shop
              </Link>
            </div>
          </section>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-14 border-t border-border pt-10">
            <div className="mb-6">
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">More to explore</p>
              <h2 className="font-heading text-2xl font-bold text-heading">Related products</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
