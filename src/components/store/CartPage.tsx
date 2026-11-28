import { Link } from 'react-router'
import { useStore } from '../../context/useStore'

export function CartPage() {
  const { cartItems, products, updateQuantity, removeFromCart, clearCart } = useStore()
  const items = cartItems.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId)
    return product ? [{ ...line, product }] : []
  })
  const subtotal = items.reduce(
    (total, line) => total + line.product.price * line.quantity,
    0,
  )

  if (items.length === 0) {
    return (
      <main className="flex min-h-[55vh] flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Your basket</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-heading">Your cart is empty</h1>
        <p className="mt-2 text-body">Browse the catalog and add something fresh to your cart.</p>
        <Link
          className="mt-6 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          to="/products"
        >
          Browse products
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Cart</span>
        </nav>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Your basket</p>
            <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Shopping cart</h1>
          </div>
          <button
            className="text-sm font-semibold text-body underline-offset-4 transition hover:text-primary hover:underline"
            onClick={clearCart}
            type="button"
          >
            Clear cart
          </button>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section aria-label="Cart items" className="space-y-3">
            {items.map(({ productId, quantity, product }) => (
              <article
                className="grid grid-cols-[76px_minmax(0,1fr)] gap-4 rounded-2xl border border-border bg-white p-4 sm:grid-cols-[96px_minmax(0,1fr)_auto] sm:items-center"
                key={productId}
              >
                <Link
                  aria-label={`View ${product.name}`}
                  className="flex h-[76px] items-center justify-center rounded-xl bg-cream p-2 sm:h-24"
                  to={`/products/${product.slug}`}
                >
                  <img alt={product.name} className="max-h-full max-w-full object-contain" src={product.image} />
                </Link>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary">{product.category}</p>
                  <h2 className="mt-1 font-heading font-semibold text-heading">
                    <Link className="transition hover:text-primary" to={`/products/${product.slug}`}>
                      {product.name}
                    </Link>
                  </h2>
                  <p className="mt-1 text-sm text-body">${product.price.toFixed(2)} each</p>
                  <button
                    className="mt-2 text-xs font-semibold text-body underline-offset-4 transition hover:text-primary hover:underline sm:hidden"
                    onClick={() => removeFromCart(productId)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
                <div className="col-span-2 flex items-center justify-between border-t border-border pt-3 sm:col-span-1 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                  <div className="flex items-center rounded-lg border border-border">
                    <button
                      aria-label={`Decrease ${product.name} quantity`}
                      className="flex h-9 w-9 items-center justify-center text-lg text-heading transition hover:text-primary"
                      disabled={quantity <= 1}
                      onClick={() => updateQuantity(productId, quantity - 1)}
                      type="button"
                    >
                      −
                    </button>
                    <span aria-label={`${quantity} in cart`} className="min-w-8 text-center text-sm font-semibold text-heading">
                      {quantity}
                    </span>
                    <button
                      aria-label={`Increase ${product.name} quantity`}
                      className="flex h-9 w-9 items-center justify-center text-lg text-heading transition hover:text-primary"
                      disabled={quantity >= product.stock}
                      onClick={() => updateQuantity(productId, quantity + 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                  <p className="font-semibold text-heading sm:mt-3">
                    ${(product.price * quantity).toFixed(2)}
                  </p>
                  <button
                    className="hidden text-xs font-semibold text-body underline-offset-4 transition hover:text-primary hover:underline sm:block"
                    onClick={() => removeFromCart(productId)}
                    type="button"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </section>

          <aside className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-lg font-semibold text-heading">Order summary</h2>
            <div className="mt-5 flex justify-between border-b border-border pb-4 text-sm">
              <span className="text-body">Subtotal</span>
              <span className="font-semibold text-heading">${subtotal.toFixed(2)}</span>
            </div>
            <p className="mt-4 text-xs leading-5 text-body">
              Shipping and taxes are not included in this demo.
            </p>
            <Link
              className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              to="/checkout"
            >
              Continue to checkout
            </Link>
            <Link
              className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-primary px-4 py-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
              to="/products"
            >
              Continue shopping
            </Link>
            <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-900">
              Preview cart: prices are sample values and are not a live quote.
            </p>
          </aside>
        </div>
      </div>
    </main>
  )
}
