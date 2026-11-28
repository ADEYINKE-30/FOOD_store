import { Link } from 'react-router'
import { useStore } from '../../context/useStore'
import { demoOrderStatuses } from '../../context/storeContext'

export function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useStore()

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <Link className="transition hover:text-primary" to="/admin/products">Admin preview</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Orders</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Store management preview</p>
            <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Demo orders</h1>
          </div>
          <div className="flex gap-4">
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/admin/products">
              Products →
            </Link>
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/admin/users">
              Users →
            </Link>
          </div>
        </div>

        <p className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Admin preview only: these order summaries are stored in this browser, contain no customer contact details, and are not real purchases. Status changes are local and are not sent to a server.
        </p>

        {orders.length > 0 ? (
          <section aria-label="Orders" className="space-y-4">
            {orders.map((order) => (
              <article className="rounded-2xl border border-border bg-white p-5 shadow-sm" key={order.id}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-primary">Order reference</p>
                    <h2 className="mt-1 font-heading text-lg font-semibold text-heading">{order.id}</h2>
                    <p className="mt-1 text-sm text-body">{new Date(order.placedAt).toLocaleString()}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="text-sm text-body" htmlFor={`order-status-${order.id}`}>Status</label>
                    <select
                      className="rounded-lg border border-border bg-white px-3 py-2 text-sm font-medium capitalize text-heading outline-none focus:border-primary"
                      id={`order-status-${order.id}`}
                      onChange={(event) => {
                        const status = demoOrderStatuses.find((value) => value === event.target.value)
                        if (status) updateOrderStatus(order.id, status)
                      }}
                      value={order.status}
                    >
                      {demoOrderStatuses.map((status) => (
                        <option className="capitalize" key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                  {order.items.map((item) => (
                    <li className="flex justify-between gap-4" key={item.productId}>
                      <span className="text-body">{item.name} × {item.quantity}</span>
                      <span className="shrink-0 text-heading">${(item.unitPrice * item.quantity).toFixed(2)}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex justify-between border-t border-border pt-4 text-sm">
                  <span className="text-body">Sample order total</span>
                  <span className="font-semibold text-heading">${order.total.toFixed(2)}</span>
                </div>
              </article>
            ))}
          </section>
        ) : (
          <div className="rounded-2xl border border-border bg-white px-6 py-14 text-center">
            <h2 className="font-heading text-xl font-semibold text-heading">No demo orders yet</h2>
            <p className="mt-2 text-sm text-body">Test checkout orders will appear here.</p>
            <Link
              className="mt-5 inline-flex rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
              to="/products"
            >
              Open customer catalog
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}
