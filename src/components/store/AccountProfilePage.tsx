import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'
import { useStore } from '../../context/useStore'

export function AccountProfilePage() {
  const { profile, updateProfile } = useStore()
  const [form, setForm] = useState(profile)
  const [notice, setNotice] = useState('')

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    updateProfile({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      deliveryAddress: form.deliveryAddress.trim(),
    })
    setNotice('Your demo profile was saved in this browser.')
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <Link className="transition hover:text-primary" to="/account">My account</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Profile</span>
        </nav>
        <div className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Account preview</p>
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Profile details</h1>
          <p className="mt-2 text-body">Update the sample contact details kept in this browser.</p>
        </div>

        <p className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          This preview stores profile details locally without account security. Use test information only; don’t enter real personal details. Passwords and sign-in are not supported here.
        </p>

        <form className="rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-7" onSubmit={saveProfile}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="profile-name">Full name</label>
              <input
                autoComplete="off"
                className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                id="profile-name"
                onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
                value={form.fullName}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="profile-email">Email address</label>
              <input
                autoComplete="off"
                className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                id="profile-email"
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                type="email"
                value={form.email}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="profile-phone">Phone number</label>
              <input
                autoComplete="off"
                className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                id="profile-phone"
                onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                type="tel"
                value={form.phone}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="profile-address">Delivery address</label>
              <textarea
                autoComplete="off"
                className="min-h-24 w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                id="profile-address"
                onChange={(event) => setForm((current) => ({ ...current, deliveryAddress: event.target.value }))}
                value={form.deliveryAddress}
              />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              className="rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              type="submit"
            >
              Save demo profile
            </button>
            {notice && <p aria-live="polite" className="text-sm text-primary">{notice}</p>}
          </div>
        </form>

        <Link className="mt-5 inline-flex text-sm font-semibold text-primary transition hover:text-primary-dark" to="/account">
          ← Back to my account
        </Link>
      </div>
    </main>
  )
}
