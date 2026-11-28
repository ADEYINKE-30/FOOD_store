import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router'
import { useStore } from '../../context/useStore'
import { homeCategories } from '../../data/homeData'
import { ProductCard } from './ProductCard'

export function ProductsPage() {
  const { products: catalogProducts, productsLoading } = useStore()
  const { categorySlug } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const searchInputRef = useRef<HTMLInputElement>(null)
  const searchTerm = searchParams.get('search') ?? ''
  const [sortBy, setSortBy] = useState('featured')
  const selectedCategory = categorySlug ?? 'all'
  const category = homeCategories.find((item) => item.slug === selectedCategory)

  const products = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()
    const filtered = catalogProducts.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === category?.name
      const searchableText = `${product.name} ${product.category} ${product.description}`.toLowerCase()
      return matchesCategory && (!query || searchableText.includes(query))
    })

    if (sortBy === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name))
    if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price)
    return filtered
  }, [catalogProducts, category?.name, searchTerm, selectedCategory, sortBy])

  function getDestination(nextCategory: string, search: string = searchTerm) {
    const query = new URLSearchParams()
    if (search.trim()) query.set('search', search.trim())
    const path = nextCategory === 'all' ? '/products' : `/category/${nextCategory}`
    const queryString = query.toString()
    return queryString ? `${path}?${queryString}` : path
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          {category ? (
            <>
              <Link className="transition hover:text-primary" to="/products">Shop</Link>
              <span aria-hidden="true" className="px-2">/</span>
              <span aria-current="page" className="text-heading">{category.name}</span>
            </>
          ) : (
            <span aria-current="page" className="text-heading">Shop</span>
          )}
        </nav>

        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            Fresh picks for your kitchen
          </p>
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">
            {category?.name ?? 'Shop organic foods'}
          </h1>
          <p className="mt-2 max-w-2xl text-body">
            {category
              ? `Browse products in ${category.name.toLowerCase()}.`
              : 'Browse the product collection and find your everyday favorites.'}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <aside aria-label="Product filters" className="h-fit rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-lg font-semibold text-heading">Filter products</h2>
            <form
              action={selectedCategory === 'all' ? '/products' : `/category/${selectedCategory}`}
              className="mt-5 space-y-5"
              method="get"
            >
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="catalog-search">
                  Search
                </label>
                <input
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="catalog-search"
                  key={`${selectedCategory}-${searchTerm}`}
                  name="search"
                  placeholder="Search products..."
                  ref={searchInputRef}
                  type="search"
                  defaultValue={searchTerm}
                />
              </div>
              <button
                className="w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
                type="submit"
              >
                Search
              </button>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="catalog-category">
                  Category
                </label>
                <select
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm text-heading outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="catalog-category"
                  onChange={(event) => navigate(getDestination(event.target.value, searchInputRef.current?.value ?? ''))}
                  value={selectedCategory}
                >
                  <option value="all">All categories</option>
                  {homeCategories.map((item) => (
                    <option key={item.slug} value={item.slug}>{item.name}</option>
                  ))}
                </select>
              </div>
              <button
                className="w-full rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-body transition hover:border-primary hover:text-primary"
                onClick={() => {
                  setSortBy('featured')
                  navigate('/products')
                }}
                type="button"
              >
                Clear filters
              </button>
            </form>
          </aside>

          <section aria-label="Product results">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p aria-live="polite" className="text-sm text-body">
                {products.length} {products.length === 1 ? 'product' : 'products'}
                {searchTerm && <> matching “{searchTerm}”</>}
              </p>
              <label className="flex items-center gap-2 text-sm text-body" htmlFor="sort-products">
                Sort by
                <select
                  className="rounded-lg border border-border bg-white px-3 py-2 text-sm text-heading outline-none focus:border-primary"
                  id="sort-products"
                  onChange={(event) => setSortBy(event.target.value)}
                  value={sortBy}
                >
                  <option value="featured">Featured</option>
                  <option value="name">Name</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </select>
              </label>
            </div>

            {productsLoading ? (
              <p className="rounded-2xl border border-border bg-white px-6 py-16 text-center text-sm text-body">
                Loading products…
              </p>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-white px-6 py-16 text-center">
                <h2 className="font-heading text-xl font-semibold text-heading">No products found</h2>
                <p className="mt-2 text-sm text-body">Try a different search or browse all categories.</p>
                <Link
                  className="mt-5 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
                  to="/products"
                >
                  Browse all products
                </Link>
              </div>
            )}

            <p className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs leading-5 text-emerald-900">
              Prices and stock are loaded from the current store catalog.
            </p>
          </section>
        </div>
      </div>
    </main>
  )
}
