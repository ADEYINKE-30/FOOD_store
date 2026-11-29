import { useEffect, useState, type FormEvent, type FormEventHandler, type ReactNode } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router'
import { ProductDetailsPage } from './components/catalog/ProductDetailsPage'
import { ProductsPage } from './components/catalog/ProductsPage'
import { AboutPage } from './components/content/AboutPage'
import { BlogPage, BlogPostPage } from './components/content/BlogPages'
import { ContactPage } from './components/content/ContactPage'
import { AdminProductsPage } from './components/admin/AdminProductsPage'
import { AdminLoginPage } from './components/admin/AdminLoginPage'
import { AdminOrdersPage } from './components/admin/AdminOrdersPage'
import { AdminUsersPage } from './components/admin/AdminUsersPage'
import { CheckoutPage } from './components/store/CheckoutPage'
import { CartPage } from './components/store/CartPage'
import { AccountPage, OrderConfirmationPage, OrderHistoryPage } from './components/store/OrdersPage'
import { CustomerAuthPage } from './components/store/CustomerAuthPage'
import { WishlistPage } from './components/store/WishlistPage'
import { AccountProfilePage } from './components/store/AccountProfilePage'
import { useStore } from './context/useStore'
import { HomePage } from './components/home/HomePage'
import './index.css'

type IconName = 'menu' | 'close' | 'search' | 'user' | 'heart' | 'bag' | 'chevron'

const navigationItems = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
]

const secondaryNavigationItems = [
  { label: 'Blog', to: '/blog' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const categoryColumns = [
  {
    title: 'Fresh Produce',
    links: [
      { label: 'Fruits & Vegetables', slug: 'fruits-vegetables' },
      { label: 'Herbs & Greens', slug: 'herbs-greens' },
    ],
  },
  {
    title: 'Bakery & Pantry',
    links: [
      { label: 'Breads & Bakery', slug: 'breads' },
      { label: 'Rice, Oil & Spices', slug: 'pantry' },
    ],
  },
  {
    title: 'More to love',
    links: [
      { label: 'Dairy & Eggs', slug: 'dairy-eggs' },
      { label: 'Beverages', slug: 'beverages' },
    ],
  },
]

function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  const commonProps = {
    'aria-hidden': true as const,
    className,
    fill: 'none',
    stroke: 'currentColor',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    strokeWidth: 1.8,
    viewBox: '0 0 24 24',
  }

  switch (name) {
    case 'menu':
      return (
        <svg {...commonProps}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      )
    case 'close':
      return (
        <svg {...commonProps}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      )
    case 'search':
      return (
        <svg {...commonProps}>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.5 4.5" />
        </svg>
      )
    case 'user':
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="8" r="3.5" />
          <path d="M5 20c.7-3.1 3.2-5 7-5s6.3 1.9 7 5" />
        </svg>
      )
    case 'heart':
      return (
        <svg {...commonProps}>
          <path d="M20.8 8.8c0 4.2-8.8 10-8.8 10s-8.8-5.8-8.8-10a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z" />
        </svg>
      )
    case 'bag':
      return (
        <svg {...commonProps}>
          <path d="M5 8h14l1 12H4L5 8Z" />
          <path d="M9 9V6a3 3 0 0 1 6 0v3" />
        </svg>
      )
    case 'chevron':
      return (
        <svg {...commonProps}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      )
  }
}

function SearchForm({
  id,
  onSubmit,
}: {
  id: string
  onSubmit?: FormEventHandler<HTMLFormElement>
}) {
  return (
    <form
      action="/products"
      className="flex h-11 w-full items-center rounded-xl border border-border bg-white pl-4 pr-1.5 transition focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10"
      role="search"
      onSubmit={onSubmit}
    >
      <label className="sr-only" htmlFor={id}>
        Search products
      </label>
      <input
        className="min-w-0 flex-1 border-0 bg-transparent text-sm text-heading outline-none placeholder:text-muted"
        id={id}
        name="search"
        placeholder="Search organic products..."
        type="search"
      />
      <button
        aria-label="Search products"
        className="flex h-9 w-10 items-center justify-center rounded-lg bg-primary text-white transition hover:bg-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        type="submit"
      >
        <Icon className="h-5 w-5" name="search" />
      </button>
    </form>
  )
}

function CategoryMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="absolute left-0 right-0 top-full z-50 border-y border-border bg-white shadow-xl md:left-auto md:right-auto md:mt-2 md:w-[min(100vw-2rem,760px)] md:rounded-2xl md:border">
      <div className="grid gap-6 p-5 sm:grid-cols-3 sm:p-7">
        {categoryColumns.map((column) => (
          <section key={column.title}>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-primary">
              {column.title}
            </h2>
            <ul className="space-y-1">
              {column.links.map((link) => (
                <li key={link.slug}>
                  <Link
                    className="block rounded-lg px-2 py-2 text-sm text-body transition hover:bg-cream hover:text-primary"
                    to={`/category/${link.slug}`}
                    onClick={onNavigate}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}

function ComingSoonPage() {
  return (
    <main className="mx-auto flex min-h-[55vh] max-w-[1600px] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Coming in a later phase</p>
      <h1 className="mt-2 font-heading text-3xl font-bold text-heading">This store page is not ready yet</h1>
      <p className="mt-2 max-w-lg text-body">The product catalog is available now. Other store areas will be added in later frontend phases.</p>
      <Link
        className="mt-6 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
        to="/"
      >
        Return home
      </Link>
    </main>
  )
}

function AdminRoute({ children }: { children: ReactNode }) {
  const { adminToken } = useStore()
  return adminToken ? children : <Navigate to="/admin/login" replace />
}

function CustomerRoute({ children }: { children: ReactNode }) {
  const { customer, customerLoading, customerToken } = useStore()
  if (customerLoading) {
    return <p className="py-16 text-center text-sm text-body">Loading your account…</p>
  }
  return customerToken && customer
    ? children
    : <Navigate to="/account/login" replace />
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false)
  const { cartCount, productsError, storeError, wishlistIds, clearStoreError } = useStore()

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        setCategoriesOpen(false)
        setMobileSearchOpen(false)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  function closeMenus() {
    setMobileMenuOpen(false)
    setCategoriesOpen(false)
  }

  function preventUnwiredSearch(event: FormEvent<HTMLFormElement>) {
    if (event.currentTarget.querySelector('input')?.value.trim()) return
    event.preventDefault()
  }

  function submitMobileSearch(event: FormEvent<HTMLFormElement>) {
    preventUnwiredSearch(event)
    if (!event.defaultPrevented) setMobileSearchOpen(false)
  }

  return (
    <>
      <div className="bg-secondary text-white">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-4 py-2 text-xs font-medium sm:px-6 lg:px-12">
          <p>Organic, farm-fresh goodness</p>
          <p className="hidden sm:block">Good food, grown with care</p>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-border bg-white shadow-sm">
          <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
            <div className="flex min-h-[76px] items-center gap-1 py-3 sm:gap-3 lg:gap-6">
              <button
                aria-controls="mobile-navigation"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-heading transition hover:bg-cream hover:text-primary sm:h-10 sm:w-10 md:hidden"
                onClick={() => setMobileMenuOpen((open) => !open)}
                type="button"
              >
                <Icon className="h-[22px] w-[22px]" name={mobileMenuOpen ? 'close' : 'menu'} />
              </button>

              <Link aria-label="Organic Foods home" className="shrink-0" to="/">
                <img alt="Organic Foods" className="h-auto w-[94px] sm:h-9 sm:w-auto md:h-11" src="/images/logo.svg" />
              </Link>

              <div className="hidden min-w-0 flex-1 md:block">
                <SearchForm id="desktop-search" onSubmit={preventUnwiredSearch} />
              </div>

              <div className="ml-auto flex items-center gap-0 sm:gap-2">
                <button
                  aria-expanded={mobileSearchOpen}
                  aria-label={mobileSearchOpen ? 'Close search' : 'Open search'}
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-heading transition hover:bg-cream hover:text-primary sm:h-10 sm:w-10 md:hidden"
                  onClick={() => setMobileSearchOpen((open) => !open)}
                  type="button"
                >
                  <Icon className="h-5 w-5" name="search" />
                </button>
                <Link
                  aria-label="My account"
                  className="flex h-8 w-8 items-center justify-center rounded-xl text-heading transition hover:bg-cream hover:text-primary sm:h-10 sm:w-auto sm:gap-2 sm:px-2"
                  to="/account"
                >
                  <Icon className="h-5 w-5" name="user" />
                  <span className="hidden text-sm font-medium sm:inline">Account</span>
                </Link>
                <Link
                  aria-label="Wishlist"
                  className="relative flex h-8 w-8 items-center justify-center rounded-xl text-heading transition hover:bg-cream hover:text-primary sm:h-10 sm:w-auto sm:gap-2 sm:px-2"
                  to="/account/wishlist"
                >
                  <Icon className="h-5 w-5" name="heart" />
                  {wishlistIds.length > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-heading sm:right-0">
                      {wishlistIds.length}
                    </span>
                  )}
                  <span className="hidden text-sm font-medium sm:inline">Wishlist</span>
                </Link>
                <Link
                  aria-label="Shopping cart"
                  className="relative flex h-8 w-8 items-center justify-center rounded-xl text-heading transition hover:bg-cream hover:text-primary sm:h-10 sm:w-auto sm:gap-2 sm:px-2"
                  to="/cart"
                >
                  <Icon className="h-5 w-5" name="bag" />
                  {cartCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-heading sm:right-0">
                      {cartCount}
                    </span>
                  )}
                  <span className="hidden text-sm font-medium sm:inline">Cart</span>
                </Link>
              </div>
            </div>

            {mobileSearchOpen && (
              <div className="pb-3 md:hidden">
                <SearchForm id="mobile-search" onSubmit={submitMobileSearch} />
              </div>
            )}

            <nav aria-label="Main navigation" className="hidden border-t border-border md:block">
              <div className="relative flex min-h-14 items-center gap-1">
                {navigationItems.map((item) => (
                  <Link
                    className="rounded-xl px-3 py-2 text-sm font-semibold uppercase tracking-wide text-heading transition hover:bg-cream hover:text-primary"
                    to={item.to}
                    key={item.label}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="relative">
                  <button
                    aria-expanded={categoriesOpen}
                    className="flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-semibold uppercase tracking-wide text-heading transition hover:bg-cream hover:text-primary"
                    onClick={() => setCategoriesOpen((open) => !open)}
                    type="button"
                  >
                    Categories
                    <Icon className={`h-4 w-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} name="chevron" />
                  </button>
                  {categoriesOpen && <CategoryMenu onNavigate={closeMenus} />}
                </div>
                {secondaryNavigationItems.map((item) => (
                  <Link
                    className="rounded-xl px-3 py-2 text-sm font-semibold uppercase tracking-wide text-heading transition hover:bg-cream hover:text-primary"
                    to={item.to}
                    key={item.label}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </nav>

            {mobileMenuOpen && (
              <div className="border-t border-border py-3 md:hidden" id="mobile-navigation">
                <nav aria-label="Mobile navigation" className="relative flex flex-col">
                  {navigationItems.map((item) => (
                    <Link
                      className="rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-wide text-heading transition hover:bg-cream hover:text-primary"
                      to={item.to}
                      key={item.label}
                      onClick={closeMenus}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <div className="relative">
                    <button
                      aria-expanded={categoriesOpen}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-left text-sm font-semibold uppercase tracking-wide text-heading transition hover:bg-cream hover:text-primary"
                      onClick={() => setCategoriesOpen((open) => !open)}
                      type="button"
                    >
                      Categories
                      <Icon className={`h-4 w-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`} name="chevron" />
                    </button>
                    {categoriesOpen && <CategoryMenu onNavigate={closeMenus} />}
                  </div>
                  {secondaryNavigationItems.map((item) => (
                    <Link
                      className="rounded-lg px-3 py-3 text-sm font-semibold uppercase tracking-wide text-heading transition hover:bg-cream hover:text-primary"
                      to={item.to}
                      key={item.label}
                      onClick={closeMenus}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>
            )}
          </div>
      </header>

      {productsError && (
        <p className="bg-red-50 px-4 py-3 text-center text-sm text-red-800" role="alert">
          Could not load the product catalog: {productsError}
        </p>
      )}
      {storeError && (
        <button
          className="w-full bg-red-50 px-4 py-3 text-center text-sm text-red-800"
          onClick={clearStoreError}
          role="alert"
          type="button"
        >
          {storeError} (dismiss)
        </button>
      )}

      <Routes>
        <Route element={<HomePage />} path="/" />
        <Route element={<ProductsPage />} path="/products" />
        <Route element={<ProductDetailsPage />} path="/products/:slug" />
        <Route element={<ProductsPage />} path="/category/:categorySlug" />
        <Route element={<CartPage />} path="/cart" />
        <Route element={<CustomerRoute><CheckoutPage /></CustomerRoute>} path="/checkout" />
        <Route element={<CustomerAuthPage mode="login" />} path="/account/login" />
        <Route element={<CustomerAuthPage mode="register" />} path="/account/register" />
        <Route element={<CustomerRoute><OrderConfirmationPage /></CustomerRoute>} path="/orders/:orderId" />
        <Route element={<CustomerRoute><AccountPage /></CustomerRoute>} path="/account" />
        <Route element={<CustomerRoute><AccountProfilePage /></CustomerRoute>} path="/account/profile" />
        <Route element={<CustomerRoute><OrderHistoryPage /></CustomerRoute>} path="/account/orders" />
        <Route element={<CustomerRoute><WishlistPage /></CustomerRoute>} path="/account/wishlist" />
        <Route element={<AdminLoginPage />} path="/admin/login" />
        <Route element={<AdminRoute><AdminProductsPage /></AdminRoute>} path="/admin/products" />
        <Route element={<AdminRoute><AdminOrdersPage /></AdminRoute>} path="/admin/orders" />
        <Route element={<AdminRoute><AdminUsersPage /></AdminRoute>} path="/admin/users" />
        <Route element={<AboutPage />} path="/about" />
        <Route element={<BlogPage />} path="/blog" />
        <Route element={<BlogPostPage />} path="/blog/:slug" />
        <Route element={<ContactPage />} path="/contact" />
        <Route element={<ComingSoonPage />} path="*" />
      </Routes>
    </>
  )
}

export default App
