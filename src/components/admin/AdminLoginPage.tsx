import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { loginAdmin } from '../../api/storeApi'
import { useStore } from '../../context/useStore'

export function AdminLoginPage() {
  const { adminToken, setAdminToken } = useStore()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (adminToken) {
    return <Navigate to="/admin/products" replace />
  }

  async function submitLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const token = await loginAdmin(email.trim(), password)
      setAdminToken(token)
      navigate('/admin/products', { replace: true })
    } catch (loginError) {
      setError(loginError instanceof Error ? loginError.message : 'Unable to sign in.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Store management</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-heading">Admin sign in</h1>
        <p className="mt-2 text-sm leading-6 text-body">Sign in to manage products and inventory.</p>
        <form className="mt-6 space-y-4" onSubmit={submitLogin}>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="admin-login-email">
              Email
            </label>
            <input
              autoComplete="username"
              className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              id="admin-login-email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="admin-login-password">
              Password
            </label>
            <input
              autoComplete="current-password"
              className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              id="admin-login-password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </div>
          {error && <p aria-live="polite" className="text-sm text-red-700">{error}</p>}
          <button
            className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
            disabled={submitting}
            type="submit"
          >
            {submitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <Link className="mt-5 inline-block text-sm font-semibold text-primary hover:text-primary-dark" to="/">
          Return to store
        </Link>
      </section>
    </main>
  )
}
