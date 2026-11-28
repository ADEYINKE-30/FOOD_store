import { Link, useParams } from 'react-router'
import { useStore } from '../../context/useStore'
import type { DemoOrder } from '../../context/storeContext'

function OrderSummary({ order }: { order: DemoOrder }) {
  return (
    <article className="rounded-2xl border border-border bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Demo order</p>
          <h2 className="mt-1 font-heading font-semibold text-heading">{order.id}</h2>
          <p className="mt-1 text-sm text-body">
            {new Date(order.placedAt).toLocaleString()}
          </p>
          <p className="mt-1 text-xs font-semibold capitalize text-body">Status: {order.status}</p>
        </div>
        <p className="font-semibold text-heading">${order.total.toFixed(2)}</p>
      </div>
      <ul className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
        {order.items.map((item) => (
          <li className="flex justify-between gap-4" key={item.productId}>
            <span className="text-body">{item.name} × {item.quantity}</span>
            <span className="shrink-0 text-heading">${(item.unitPrice * item.quantity).toFixed(2)}</span>
          </li>
        ))}
      </ul>
      <Link
        className="mt-4 inline-flex text-sm font-semibold text-primary transition hover:text-primary-dark"
        to={`/orders/${order.id}`}
      >
        View order details <span aria-hidden="true" className="ml-1">→</span>
      </Link>
    </article>
  )
}

export function AccountPage() {
  const { profile } = useStore()

  return (
    <main className="min-h-[55vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Customer area</p>
        <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">My account</h1>
        <p className="mt-3 max-w-2xl leading-7 text-body">
          {profile.fullName ? `Profile preview for ${profile.fullName}. ` : ''}
          Sign-in is not connected yet. You can manage local demo profile details and view sample orders saved in this browser.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            className="inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            to="/account/profile"
          >
            Manage profile preview
          </Link>
          <Link
            className="inline-flex rounded-xl border border-primary px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
            to="/account/orders"
          >
            View my orders
          </Link>
          <Link
            className="inline-flex rounded-xl border border-primary px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
            to="/account/wishlist"
          >
            View wishlist
          </Link>
          <Link
            className="inline-flex rounded-xl border border-border px-5 py-3 text-sm font-semibold text-body transition hover:border-primary hover:text-primary"
            to="/admin/products"
          >
            Admin product preview
          </Link>
          <Link
            className="inline-flex rounded-xl border border-border px-5 py-3 text-sm font-semibold text-body transition hover:border-primary hover:text-primary"
            to="/admin/orders"
          >
            Admin orders preview
          </Link>
          <Link
            className="inline-flex rounded-xl border border-border px-5 py-3 text-sm font-semibold text-body transition hover:border-primary hover:text-primary"
            to="/admin/users"
          >
            Admin users preview
          </Link>
        </div>
      </div>
    </main>
  )
}

export function OrderHistoryPage() {
  const { orders } = useStore()

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1000px] px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <Link className="transition hover:text-primary" to="/account">My account</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Orders</span>
        </nav>
        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Order history</p>
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">My orders</h1>
        </div>

        <p className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          These are demo orders stored in this browser only. They are not sent to a store and do not represent real purchases.
        </p>

        {orders.length > 0 ? (
          <div className="space-y-4">
            {orders.map((order) => <OrderSummary key={order.id} order={order} />)}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-white px-6 py-14 text-center">
            <h2 className="font-heading text-xl font-semibold text-heading">No orders yet</h2>
            <p className="mt-2 text-sm text-body">Your demo order history will appear here after checkout.</p>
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

export function OrderConfirmationPage() {
  const { orderId } = useParams()
  const { orders } = useStore()
  const order = orders.find((item) => item.id === orderId)

  if (!order) {
    return (
      <main className="flex min-h-[55vh] flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Order details</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-heading">Order not found</h1>
        <p className="mt-2 text-body">This demo order is not saved in the current browser.</p>
        <Link
          className="mt-6 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          to="/account/orders"
        >
          View my orders
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[800px] px-4 sm:px-6">
        <div className="mb-7 rounded-2xl border border-primary/20 bg-white p-6 text-center shadow-sm sm:p-9">
          <div aria-hidden="true" className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-2xl text-primary">✓</div>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.16em] text-primary">Demo checkout complete</p>
          <h1 className="mt-2 font-heading text-3xl font-bold text-heading">Your preview order is recorded</h1>
          <p className="mt-2 text-sm leading-6 text-body">
            This is a local demo only. No payment was taken and the order was not sent to a store.
          </p>
          <p className="mt-5 text-sm text-body">Order reference</p>
          <p className="font-heading text-lg font-semibold text-heading">{order.id}</p>
        </div>

        <OrderSummary order={order} />
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            className="inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            to="/account/orders"
          >
            View my orders
          </Link>
          <Link
            className="inline-flex rounded-xl border border-primary px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/5"
            to="/products"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    </main>
  )
}
