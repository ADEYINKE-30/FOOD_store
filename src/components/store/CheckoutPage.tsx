import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { useStore } from '../../context/useStore'

export function CheckoutPage() {
  const { cartItems, placeOrder, products, productsLoading, profile } = useStore()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const items = cartItems.flatMap((line) => {
    const product = products.find((item) => item.id === line.productId)
    return product ? [{ ...line, product }] : []
  })
  const total = items.reduce((sum, line) => sum + line.product.price * line.quantity, 0)

  if (productsLoading) {
    return <p className="py-16 text-center text-sm text-body">Loading checkout…</p>
  }

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    const formData = new FormData(event.currentTarget)
    try {
      const order = await placeOrder({
        phone: String(formData.get('phone') ?? ''),
        deliveryAddress: String(formData.get('address') ?? ''),
        city: String(formData.get('city') ?? ''),
        postalCode: String(formData.get('postalCode') ?? ''),
      })
      navigate(`/orders/${order.id}`)
    } catch (orderError) {
      setError(orderError instanceof Error ? orderError.message : 'Unable to place your order.')
    } finally {
      setSubmitting(false)
    }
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
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Checkout</h1>
          <p className="mt-2 max-w-2xl text-body">
            Review your order and confirm where it should be delivered.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <form className="rounded-2xl border border-border bg-white p-5 sm:p-7" onSubmit={submitOrder}>
            <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
              <p className="font-semibold">Cash on delivery</p>
              <p className="mt-1">Your order will be saved and sent to the store. Payment is due when it is delivered.</p>
            </div>

            <h2 className="font-heading text-lg font-semibold text-heading">Delivery details</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm text-body">
                  Order for <span className="font-semibold text-heading">{profile.fullName}</span> ({profile.email})
                </p>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="checkout-phone">Phone number</label>
                <input
                  autoComplete="tel"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="checkout-phone"
                  name="phone"
                  defaultValue={profile.phone}
                  required
                  type="tel"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="checkout-address">Street address</label>
                <input
                  autoComplete="street-address"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="checkout-address"
                  name="address"
                  defaultValue={profile.deliveryAddress}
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
                  defaultValue={profile.city}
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
                  defaultValue={profile.postalCode}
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
              disabled={submitting}
              type="submit"
            >
              {submitting ? 'Placing order…' : 'Place order'}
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
              <span className="text-heading">Order total</span>
              <span className="text-heading">${total.toFixed(2)}</span>
            </div>
            <p className="mt-4 text-xs leading-5 text-body">
              Total reflects current product prices only; no delivery fee or tax has been added.
            </p>
          </aside>
        </div>
      </div>
    </main>
  )
}
