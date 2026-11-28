import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

const contactDetails = [
  { title: 'Email', value: 'Support contact to be announced' },
  { title: 'Phone', value: 'Phone support to be announced' },
  { title: 'Hours', value: 'Support hours to be confirmed' },
]

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  function submitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Contact</span>
        </nav>

        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">We’re here to help</p>
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">Contact us</h1>
          <p className="mt-2 max-w-2xl text-body">Questions about products or the store? Support details will be added before launch.</p>
        </div>

        <p className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          Contact form preview only: messages are not sent or saved. Please use test details until the support service is connected.
        </p>

        <div className="grid gap-6 lg:grid-cols-2">
          <section aria-label="Contact information" className="space-y-4">
            {contactDetails.map((detail) => (
              <article className="rounded-2xl border border-border bg-white p-5" key={detail.title}>
                <h2 className="font-heading font-semibold text-heading">{detail.title}</h2>
                <p className="mt-1 text-sm text-body">{detail.value}</p>
              </article>
            ))}
          </section>

          <form className="space-y-4 rounded-2xl border border-border bg-white p-5 shadow-sm sm:p-6" onSubmit={submitMessage}>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="contact-name">Your name</label>
              <input
                autoComplete="off"
                className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                id="contact-name"
                name="name"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="contact-email">Email address</label>
              <input
                autoComplete="off"
                className="w-full rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                id="contact-email"
                name="email"
                required
                type="email"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-heading" htmlFor="contact-message">Message</label>
              <textarea
                className="min-h-32 w-full resize-y rounded-xl border border-border px-3 py-2.5 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10"
                id="contact-message"
                name="message"
                required
              />
            </div>
            <button
              className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              type="submit"
            >
              Preview message
            </button>
            {submitted && (
              <p aria-live="polite" className="rounded-xl border border-border bg-cream p-3 text-sm text-body" role="status">
                This preview did not send your message. Support will be available when the contact service is connected.
              </p>
            )}
          </form>
        </div>
      </div>
    </main>
  )
}
