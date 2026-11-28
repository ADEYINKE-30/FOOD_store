import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useStore } from '../../context/useStore'

export function CheckoutPage() {
  const { cartItems, placeOrder, products } = useStore()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const items = cartItems.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId)
    return product ? [{ ...line, product }] : []
  })
  const total = items.reduce((sum, line) => sum + line.product.price * line.quantity, 0)

  function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const order = placeOrder()
    if (!order) {
      setError('Your cart could not be checked. Return to your cart and try again.')
      return
    }
    navigate(`/orders/${order.id}`)
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[55vh] flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Checkout</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-heading">Your cart is empty</h1>
        <p className="mt-2 text-body">Add products before continuing to checkout.</p>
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
          <Link className="transition hover:text-primary" to="/cart">Cart</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Checkout</span>
        </nav>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Almost there</p>
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Checkout preview</h1>
          <p className="mt-2 max-w-2xl text-body">
            Review your sample order and enter test details to preview the order confirmation.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <form className="rounded-2xl border border-border bg-white p-5 sm:p-7" onSubmit={submitOrder}>
            <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
              <p className="font-semibold">Demo checkout only</p>
              <p className="mt-1">
                No payment is collected and no order is sent to a store. Use test details only; contact and delivery details are not saved.
              </p>
            </div>

            <h2 className="font-heading text-lg font-semibold text-heading">Delivery details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="checkout-name">Full name</label>
                <input
                  autoComplete="name"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="checkout-name"
                  name="name"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="checkout-email">Email address</label>
                <input
                  autoComplete="email"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="checkout-email"
                  name="email"
                  required
                  type="email"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="checkout-address">Street address</label>
                <input
                  autoComplete="street-address"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="checkout-address"
                  name="address"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="checkout-city">City</label>
                <input
                  autoComplete="address-level2"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="checkout-city"
                  name="city"
                  required
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="checkout-postal">Postal code</label>
                <input
                  autoComplete="postal-code"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="checkout-postal"
                  name="postalCode"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
                {error}
              </p>
            )}

            <button
              className="mt-6 w-full rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark sm:w-auto"
              type="submit"
            >
              Place demo order
            </button>
          </form>

          <aside className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-lg font-semibold text-heading">Order summary</h2>
            <ul className="mt-4 divide-y divide-border">
              {items.map(({ productId, quantity, product }) => (
                <li className="flex justify-between gap-4 py-3 text-sm" key={productId}>
                  <span className="text-body">{product.name} <span className="text-muted">× {quantity}</span></span>
                  <span className="shrink-0 font-medium text-heading">${(product.price * quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-between border-t border-border pt-4 font-semibold">
              <span className="text-heading">Sample total</span>
              <span className="text-heading">${total.toFixed(2)}</span>
            </div>
            <p className="mt-4 text-xs leading-5 text-body">
              Shipping and taxes are not included. Live pricing and order processing will be connected to the backend later.
            </p>
          </aside>
        </div>
      </div>
    </main>
  )
}
