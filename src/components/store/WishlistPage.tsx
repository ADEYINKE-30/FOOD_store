import { Link } from 'react-router'
import { ProductCard } from '../catalog/ProductCard'
import { useStore } from '../../context/useStore'

export function WishlistPage() {
  const { products: catalogProducts, wishlistIds } = useStore()
  const products = wishlistIds
    .map((id) => catalogProducts.find((product) => product.id === id))
    .filter((product) => product !== undefined)

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Wishlist</span>
        </nav>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Saved for later</p>
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Your wishlist</h1>
          <p className="mt-2 text-body">Keep the products you love close by.</p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-white px-6 py-16 text-center">
            <h2 className="font-heading text-xl font-semibold text-heading">Your wishlist is empty</h2>
            <p className="mt-2 text-sm text-body">Save products from the catalog to find them here later.</p>
            <Link
              className="mt-5 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
              to="/products"
            >
              Browse products
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}
