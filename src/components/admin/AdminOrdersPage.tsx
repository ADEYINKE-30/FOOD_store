import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  getAdminOrders,
  orderStatuses,
  updateAdminOrderStatus,
  type OrderStatus,
  type StoreOrder,
} from '../../api/storeApi'
import { useStore } from '../../context/useStore'

export function AdminOrdersPage() {
  const { adminToken } = useStore()
  const [orders, setOrders] = useState<StoreOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState('')

  useEffect(() => {
    let active = true
    getAdminOrders(adminToken ?? '')
      .then((loadedOrders) => {
        if (active) setOrders(loadedOrders)
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load orders.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [adminToken])

  async function changeStatus(orderId: string, status: OrderStatus) {
    if (!adminToken) return
    setUpdatingId(orderId)
    setError('')
    try {
      const updatedOrder = await updateAdminOrderStatus(adminToken, orderId, status)
      setOrders((current) => current.map((order) => order.id === updatedOrder.id ? updatedOrder : order))
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Unable to update order status.')
    } finally {
      setUpdatingId('')
    }
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <Link className="transition hover:text-primary" to="/admin/products">Store management</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Orders</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Store management</p>
            <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Orders</h1>
          </div>
          <div className="flex gap-4">
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/admin/products">
              Products →
            </Link>
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/admin/users">
              Customers →
            </Link>
          </div>
        </div>

        {error && <p className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">{error}</p>}
        {loading ? (
          <p className="py-12 text-center text-sm text-body">Loading orders…</p>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-border bg-white p-8 text-center text-body">No orders have been placed yet.</div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <article className="rounded-2xl border border-border bg-white p-5 shadow-sm" key={order.id}>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
                  <div>
                    <h2 className="font-heading text-lg font-semibold text-heading">Order #{order.id.slice(-8)}</h2>
                    <p className="mt-1 text-sm text-body">
                      {new Date(order.placedAt).toLocaleString()} · {order.customerName} · {order.customerEmail}
                    </p>
                  </div>
                  <label className="flex items-center gap-2 text-sm font-medium text-heading">
                    Status
                    <select
                      aria-label={`Status for order ${order.id}`}
                      className="rounded-lg border border-border bg-white px-3 py-2 capitalize outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                      disabled={updatingId === order.id}
                      onChange={(event) => {
                        const status = orderStatuses.find((value) => value === event.target.value)
                        if (status) void changeStatus(order.id, status)
                      }}
                      value={order.status}
                    >
                      {orderStatuses.map((status) => (
                        <option className="capitalize" key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid gap-5 pt-4 md:grid-cols-[minmax(0,1fr)_minmax(240px,0.7fr)]">
                  <div>
                    <h3 className="text-sm font-semibold text-heading">Items · ${order.total.toFixed(2)}</h3>
                    <ul className="mt-2 space-y-1 text-sm text-body">
                      {order.items.map((item) => (
                        <li key={item.productId}>{item.name} × {item.quantity} — ${(item.unitPrice * item.quantity).toFixed(2)}</li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-body">Cash on delivery · {order.paymentStatus}</p>
                  </div>
                  <div className="text-sm text-body">
                    <h3 className="font-semibold text-heading">Delivery</h3>
                    <p className="mt-2">{order.phone}</p>
                    <p>{order.deliveryAddress}, {order.city} {order.postalCode}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
