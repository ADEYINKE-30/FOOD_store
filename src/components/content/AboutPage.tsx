import { Link } from 'react-router'

export function AboutPage() {
  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">About</span>
        </nav>

        <div className="mb-9 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Our story</p>
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">About Organic Foods</h1>
          <p className="mt-3 text-lg leading-7 text-body">Good food, grown with care.</p>
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5 leading-7 text-body">
            <p>
              Organic Foods is being built for people who want a straightforward way to browse everyday groceries, fresh produce, and pantry favorites.
            </p>
            <p>
              Our goal is to make product information clear and shopping simple, while creating room to share more about the food, makers, and growing practices behind the items we offer.
            </p>
            <p>
              This website is a preview. Product availability, sourcing details, delivery information, and customer support will be confirmed before the store launches.
            </p>
            <Link
              className="mt-2 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
              to="/products"
            >
              Browse the catalog
            </Link>
          </div>
          <img
            alt="A basket of fresh vegetables"
            className="h-full max-h-[460px] min-h-64 w-full rounded-2xl object-cover shadow-sm"
            src="/images/banner-1.jpg"
          />
        </div>

        <section className="mt-12 grid gap-4 md:grid-cols-3">
          {[
            { title: 'Thoughtful choices', description: 'Browse a range of fresh and pantry products in one place.' },
            { title: 'Clear product details', description: 'See descriptions, categories, and preview availability as you shop.' },
            { title: 'Built around your table', description: 'Find everyday ingredients for meals and moments at home.' },
          ].map((item) => (
            <article className="rounded-2xl border border-border bg-white p-5" key={item.title}>
              <h2 className="font-heading text-lg font-semibold text-heading">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-body">{item.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}
