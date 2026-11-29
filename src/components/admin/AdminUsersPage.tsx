import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
  getAdminUsers,
  updateAdminUserStatus,
  type AdminCustomer,
} from '../../api/storeApi'
import { useStore } from '../../context/useStore'

export function AdminUsersPage() {
  const { adminToken } = useStore()
  const [customers, setCustomers] = useState<AdminCustomer[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState('')
  const activeCustomers = customers.filter((customer) => customer.status === 'active').length

  useEffect(() => {
    let active = true
    getAdminUsers(adminToken ?? '')
      .then((loadedCustomers) => {
        if (active) setCustomers(loadedCustomers)
      })
      .catch((loadError: unknown) => {
        if (active) setError(loadError instanceof Error ? loadError.message : 'Unable to load customers.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [adminToken])

  async function changeStatus(customerId: string, status: AdminCustomer['status']) {
    if (!adminToken) return
    setUpdatingId(customerId)
    setError('')
    try {
      const updatedCustomer = await updateAdminUserStatus(adminToken, customerId, status)
      setCustomers((current) =>
        current.map((customer) => customer.id === updatedCustomer.id ? updatedCustomer : customer),
      )
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Unable to update customer status.')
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
          <span aria-current="page" className="text-heading">Customers</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Store management</p>
            <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Customers</h1>
          </div>
          <div className="flex gap-4">
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/admin/products">
              Products →
            </Link>
            <Link className="text-sm font-semibold text-primary transition hover:text-primary-dark" to="/admin/orders">
              Orders →
            </Link>
          </div>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm text-body">Registered customers</p>
            <p className="mt-1 font-heading text-2xl font-bold text-heading">{customers.length}</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm text-body">Active customers</p>
            <p className="mt-1 font-heading text-2xl font-bold text-heading">{activeCustomers}</p>
          </div>
        </div>

        {error && <p className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">{error}</p>}
        {loading ? (
          <p className="py-12 text-center text-sm text-body">Loading customers…</p>
        ) : customers.length === 0 ? (
          <div className="rounded-2xl border border-border bg-white p-8 text-center text-body">No customers have registered yet.</div>
        ) : (
          <section aria-label="Customer list" className="space-y-3">
            {customers.map((customer) => (
              <article
                className="grid gap-3 rounded-2xl border border-border bg-white p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                key={customer.id}
              >
                <div className="min-w-0">
                  <h2 className="truncate font-heading font-semibold text-heading">{customer.name}</h2>
                  <p className="mt-1 break-all text-sm text-body">{customer.email}</p>
                  <p className="mt-1 text-sm text-body">{customer.phone || 'No phone number provided'}</p>
                  <p className="mt-1 text-xs text-muted">
                    Registered {new Date(customer.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <label className="flex items-center gap-2 text-sm font-medium text-heading">
                  Account status
                  <select
                    aria-label={`Account status for ${customer.email}`}
                    className="rounded-lg border border-border bg-white px-3 py-2 outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                    disabled={updatingId === customer.id}
                    onChange={(event) => void changeStatus(
                      customer.id,
                      event.target.value === 'disabled' ? 'disabled' : 'active',
                    )}
                    value={customer.status}
                  >
                    <option value="active">Active</option>
                    <option value="disabled">Disabled</option>
                  </select>
                </label>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  )
}
