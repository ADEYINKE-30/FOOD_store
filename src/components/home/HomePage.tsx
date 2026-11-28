import { Link } from 'react-router'
import { ProductCard } from '../catalog/ProductCard'
import { BlogCard } from '../content/BlogCard'
import { useStore } from '../../context/useStore'
import { blogPosts } from '../../data/blogData'
import {
  homeCategories,
  sampleTestimonials,
} from '../../data/homeData'

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
            {eyebrow}
          </p>
        )}
        <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">{title}</h2>
        {description && <p className="mt-2 max-w-2xl text-sm text-body sm:text-base">{description}</p>}
      </div>
      <Link
        className="inline-flex items-center gap-2 rounded-xl border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
        to="/products"
      >
        View all
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}

function BenefitIcon({ kind }: { kind: 'leaf' | 'check' | 'basket' }) {
  if (kind === 'leaf') {
    return (
      <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24">
        <path d="M19.5 4.5c-8.5 0-13 3.8-13 9.2A5.8 5.8 0 0 0 12.3 19c5.4 0 7.2-6 7.2-14.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
        <path d="M4.5 20c2.4-4.1 5.8-7.4 10.1-9.8" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
      </svg>
    )
  }

  if (kind === 'check') {
    return (
      <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24">
        <path d="M12 3.5 19 6v5.5c0 4.2-2.8 7.4-7 9-4.2-1.6-7-4.8-7-9V6l7-2.5Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
        <path d="m8.7 12.1 2.2 2.2 4.5-4.7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.7" />
      </svg>
    )
  }

  return (
    <svg aria-hidden="true" className="h-7 w-7" fill="none" viewBox="0 0 24 24">
      <path d="M4 9h16l-1.2 10H5.2L4 9Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.7" />
      <path d="M8 9V6a4 4 0 0 1 8 0v3M8 13v2m4-2v2m4-2v2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
    </svg>
  )
}

function HeroSection() {
  return (
    <section
      className="bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/images/banner-1.jpg')" }}
    >
      <div className="mx-auto max-w-[1600px] px-4 py-10 sm:px-6 md:py-16 lg:px-12 lg:py-20">
        <div className="max-w-2xl rounded-2xl bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:p-8 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none">
          <p className="font-serif text-lg italic text-primary md:text-xl">Farm to table</p>
          <h1 className="mt-2 font-heading text-4xl font-bold leading-tight tracking-tight text-heading sm:text-5xl lg:text-6xl">
            <span className="text-primary">Organic</span> foods for your table
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg">
            Explore fresh produce and wholesome pantry favorites for everyday meals.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/20 transition hover:bg-primary-dark sm:text-base"
              to="/products"
            >
              Start shopping
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-xl border-2 border-primary bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary/5 sm:text-base"
              to="/about"
            >
              Our story
            </Link>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3">
        <div className="flex flex-col items-center gap-3 bg-primary-light p-5 text-center text-white sm:flex-row sm:text-left md:justify-center md:p-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20">
            <BenefitIcon kind="leaf" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-semibold">Fresh food</h2>
            <p className="mt-1 text-sm text-white/90">Seasonal picks for your kitchen.</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 bg-secondary p-5 text-center text-white sm:flex-row sm:text-left md:justify-center md:p-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20">
            <BenefitIcon kind="check" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-semibold">Organic choices</h2>
            <p className="mt-1 text-sm text-white/90">Discover options for everyday meals.</p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-3 bg-accent p-5 text-center text-white sm:flex-row sm:text-left md:justify-center md:p-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20">
            <BenefitIcon kind="basket" />
          </span>
          <div>
            <h2 className="font-heading text-lg font-semibold">Easy shopping</h2>
            <p className="mt-1 text-sm text-white/90">Find favorites for your table.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function CategorySection() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionHeading
          eyebrow="Find your favorites"
          title="Shop by category"
          description="Browse fresh picks and pantry essentials by category."
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-4 lg:grid-cols-8">
          {homeCategories.map((category) => (
            <Link
              className="group text-center"
              to={`/category/${category.slug}`}
              key={category.slug}
            >
              <img
                alt=""
                className="mx-auto aspect-square h-24 w-24 rounded-full object-cover ring-4 ring-white shadow-md transition duration-300 group-hover:-translate-y-1 group-hover:ring-primary/15 sm:h-28 sm:w-28"
                loading="lazy"
                src={category.image}
              />
              <h3 className="mt-3 text-sm font-semibold text-heading transition group-hover:text-primary">
                {category.name}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturedProductsSection() {
  const { products } = useStore()
  const currentFeaturedProducts = products.slice(0, 8)

  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionHeading
          eyebrow="From our catalog"
          title="Featured products"
          description="Explore fresh picks and pantry essentials from our current catalog."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {currentFeaturedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
            to="/products"
          >
            Explore all products
          </Link>
        </div>
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionHeading
          eyebrow="Customer stories"
          title="Good food, shared"
          description="Sample testimonials for the layout preview. These should be replaced with real, approved customer feedback before launch."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {sampleTestimonials.map((testimonial, index) => (
            <figure className="rounded-2xl border border-border bg-white p-6 shadow-sm" key={testimonial.image}>
              <div aria-label="Sample review" className="mb-4 flex gap-1 text-accent">
                {Array.from({ length: 5 }, (_, star) => (
                  <span aria-hidden="true" key={star}>★</span>
                ))}
                <span className="sr-only">Sample rating</span>
              </div>
              <blockquote className="min-h-20 leading-7 text-body">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <img
                  alt="Placeholder customer portrait"
                  className="h-11 w-11 rounded-full object-cover"
                  loading="lazy"
                  src={testimonial.image}
                />
                <div>
                  <p className="text-sm font-semibold text-heading">Sample customer {index + 1}</p>
                  <p className="text-xs text-muted">Placeholder testimonial</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function CallToActionSection() {
  return (
    <section className="px-4 pb-12 sm:px-6 md:pb-16 lg:px-12">
      <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-6 rounded-3xl bg-secondary px-6 py-9 text-white sm:px-10 md:flex-row md:items-center md:px-12 md:py-12">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c6e7ad]">A fresh start</p>
          <h2 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">
            Bring something wholesome to your table.
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/80 sm:text-base">
            Explore the range and find your next everyday favorite.
          </p>
        </div>
        <Link
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#e09510] sm:text-base"
          to="/products"
        >
          Browse products
        </Link>
      </div>
    </section>
  )
}

function BlogSection() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">From our journal</p>
            <h2 className="font-heading text-2xl font-bold text-heading sm:text-3xl">Fresh ideas for your kitchen</h2>
            <p className="mt-2 max-w-2xl text-sm text-body sm:text-base">Browse practical tips, pantry notes, and simple meal inspiration.</p>
          </div>
          <Link
            className="inline-flex items-center gap-2 rounded-xl border border-primary px-4 py-2 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
            to="/blog"
          >
            View all articles <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      </div>
    </section>
  )
}

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <CategorySection />
      <FeaturedProductsSection />
      <TestimonialsSection />
      <BlogSection />
      <CallToActionSection />
    </main>
  )
}
