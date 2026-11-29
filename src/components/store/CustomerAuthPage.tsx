import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router'
import { useStore } from '../../context/useStore'

export function CustomerAuthPage({ mode }: { mode: 'login' | 'register' }) {
  const { customer, customerToken, customerLoading, loginCustomer, registerCustomer } = useStore()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const isRegister = mode === 'register'

  if (customerToken && (customer || customerLoading)) {
    return <Navigate to="/account" replace />
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      if (isRegister) await registerCustomer(name.trim(), email.trim(), password)
      else await loginCustomer(email.trim(), password)
      navigate('/account', { replace: true })
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : 'Unable to sign in.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-[60vh] items-center justify-center bg-cream px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Customer account</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-heading">
          {isRegister ? 'Create your account' : 'Sign in'}
        </h1>
        <p className="mt-2 text-sm leading-6 text-body">
          {isRegister
            ? 'Create an account to save your cart and track your orders.'
            : 'Sign in to manage your profile and view your orders.'}
        </p>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          {isRegister && (
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="customer-name">
                Full name
              </label>
              <input
                autoComplete="name"
                className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                id="customer-name"
                maxLength={120}
                minLength={2}
                onChange={(event) => setName(event.target.value)}
                required
                value={name}
              />
            </div>
          )}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="customer-email">
              Email
            </label>
            <input
              autoComplete="email"
              className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              id="customer-email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="customer-password">
              Password
            </label>
            <input
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
              id="customer-password"
              minLength={isRegister ? 12 : undefined}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
            {isRegister && <p className="mt-1 text-xs text-muted">Use at least 12 characters.</p>}
          </div>
          {error && <p aria-live="polite" className="text-sm text-red-700" role="alert">{error}</p>}
          <button
            className="w-full rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
            disabled={submitting}
            type="submit"
          >
            {submitting ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <p className="mt-5 text-sm text-body">
          {isRegister ? 'Already have an account?' : 'New to Organic Foods?'}{' '}
          <Link
            className="font-semibold text-primary hover:text-primary-dark"
            to={isRegister ? '/account/login' : '/account/register'}
          >
            {isRegister ? 'Sign in' : 'Create an account'}
          </Link>
        </p>
        <Link className="mt-4 inline-block text-sm font-semibold text-primary hover:text-primary-dark" to="/">
          Return to store
        </Link>
      </section>
    </main>
  )
}
