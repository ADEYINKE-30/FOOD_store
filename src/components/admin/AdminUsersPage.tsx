import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useStore } from '../../context/useStore'
import type { DemoUser, DemoUserRole, DemoUserStatus } from '../../context/storeContext'

interface UserFormState {
  name: string
  email: string
  role: DemoUserRole
  status: DemoUserStatus
}

const emptyForm: UserFormState = {
  name: '',
  email: '',
  role: 'customer',
  status: 'active',
}

function toFormState(user: DemoUser): UserFormState {
  return {
    name: user.name,
    email: user.email,
    role: user.role,
    status: user.status,
  }
}

export function AdminUsersPage() {
  const { demoUsers, addDemoUser, updateDemoUser, deleteDemoUser } = useStore()
  const [form, setForm] = useState<UserFormState>(emptyForm)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  const activeUsers = demoUsers.filter((user) => user.status === 'active').length

  function resetForm() {
    setForm(emptyForm)
    setEditingId(null)
  }

  function submitUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const user = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      role: form.role,
      status: form.status,
    }

    const duplicateEmail = demoUsers.some(
      (existing) => existing.id !== editingId && existing.email.toLowerCase() === user.email,
    )
    if (duplicateEmail) {
      setNotice('A demo user with this email already exists.')
      return
    }

    if (editingId) {
      const currentUser = demoUsers.find((item) => item.id === editingId)
      if (!currentUser) {
        setNotice('This demo user is no longer available to edit.')
        resetForm()
        return
      }
      updateDemoUser({ ...currentUser, ...user })
      setNotice(`${user.name} was updated in this browser.`)
    } else if (addDemoUser(user)) {
      setNotice(`${user.name} was added to the sample user list.`)
    } else {
      setNotice('A demo user with this email already exists.')
      return
    }

    resetForm()
  }

  function confirmDelete(user: DemoUser) {
    if (pendingDeleteId !== user.id) {
      setPendingDeleteId(user.id)
      return
    }
    deleteDemoUser(user.id)
    if (editingId === user.id) resetForm()
    setPendingDeleteId(null)
    setNotice(`${user.name} was removed from the sample user list.`)
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <Link className="transition hover:text-primary" to="/account">My account</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Admin users</span>
        </nav>

        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Store management preview</p>
            <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">User management</h1>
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

        <p className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Demo users only: records are fictional and saved in this browser. There is no sign-in, authentication, or access control; role and status changes do not grant or revoke real permissions. Do not deploy this preview or enter real user data.
        </p>

        <div className="mb-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm text-body">Sample users</p>
            <p className="mt-1 font-heading text-2xl font-bold text-heading">{demoUsers.length}</p>
          </div>
          <div className="rounded-2xl border border-border bg-white p-5">
            <p className="text-sm text-body">Active sample users</p>
            <p className="mt-1 font-heading text-2xl font-bold text-heading">{activeUsers}</p>
          </div>
        </div>

        <div className="grid items-start gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <section className="rounded-2xl border border-border bg-white p-5 shadow-sm">
            <h2 className="font-heading text-lg font-semibold text-heading">
              {editingId ? 'Edit demo user' : 'Add a demo user'}
            </h2>
            <form className="mt-5 space-y-4" onSubmit={submitUser}>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="demo-user-name">Name</label>
                <input
                  autoComplete="off"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="demo-user-name"
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  required
                  value={form.name}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="demo-user-email">Email</label>
                <input
                  autoComplete="off"
                  className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="demo-user-email"
                  onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                  required
                  type="email"
                  value={form.email}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="demo-user-role">Role</label>
                <select
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="demo-user-role"
                  onChange={(event) => setForm((current) => ({
                    ...current,
                    role: event.target.value === 'admin' ? 'admin' : 'customer',
                  }))}
                  value={form.role}
                >
                  <option value="customer">Customer</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="demo-user-status">Status</label>
                <select
                  className="w-full rounded-xl border border-border bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  id="demo-user-status"
                  onChange={(event) => setForm((current) => ({
                    ...current,
                    status: event.target.value === 'disabled' ? 'disabled' : 'active',
                  }))}
                  value={form.status}
                >
                  <option value="active">Active</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>
              <p className="text-xs leading-5 text-muted">No passwords or authentication credentials are stored in this preview.</p>
              <div className="flex flex-wrap gap-2">
                <button
                  className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
                  type="submit"
                >
                  {editingId ? 'Save changes' : 'Add demo user'}
                </button>
                {editingId && (
                  <button
                    className="rounded-xl border border-border px-4 py-2.5 text-sm font-semibold text-body transition hover:border-primary hover:text-primary"
                    onClick={resetForm}
                    type="button"
                  >
                    Cancel edit
                  </button>
                )}
              </div>
              {notice && <p aria-live="polite" className="text-sm text-primary">{notice}</p>}
            </form>
          </section>

          <section aria-label="Sample users">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-heading text-xl font-semibold text-heading">Sample user list</h2>
              <span className="text-sm text-body">{demoUsers.length} users</span>
            </div>
            <div className="space-y-3">
              {demoUsers.map((user) => (
                <article
                  className="grid gap-3 rounded-2xl border border-border bg-white p-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                  key={user.id}
                >
                  <div className="min-w-0">
                    <h3 className="truncate font-heading font-semibold text-heading">{user.name}</h3>
                    <p className="mt-1 break-all text-sm text-body">{user.email}</p>
                    <p className="mt-1 text-xs capitalize text-muted">{user.role} · {user.status}</p>
                  </div>
                  <div className="flex gap-2 border-t border-border pt-3 sm:border-0 sm:pt-0">
                    <button
                      className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-heading transition hover:border-primary hover:text-primary"
                      onClick={() => {
                        setForm(toFormState(user))
                        setEditingId(user.id)
                        setPendingDeleteId(null)
                        setNotice('')
                      }}
                      type="button"
                    >
                      Edit
                    </button>
                    {pendingDeleteId === user.id ? (
                      <>
                        <button
                          className="rounded-lg bg-red-700 px-3 py-2 text-sm font-semibold text-white transition hover:bg-red-800"
                          onClick={() => confirmDelete(user)}
                          type="button"
                        >
                          Confirm
                        </button>
                        <button
                          className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-body"
                          onClick={() => setPendingDeleteId(null)}
                          type="button"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        className="rounded-lg border border-border px-3 py-2 text-sm font-semibold text-body transition hover:border-red-300 hover:text-red-700"
                        onClick={() => confirmDelete(user)}
                        type="button"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
