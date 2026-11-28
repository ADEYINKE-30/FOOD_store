import { Link, useParams } from 'react-router'
import { BlogCard } from './BlogCard'
import { blogPosts } from '../../data/blogData'

export function BlogPage() {
  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">Blog</span>
        </nav>
        <div className="mb-8 max-w-3xl">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">Ideas for everyday meals</p>
          <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl">The Organic Foods journal</h1>
          <p className="mt-2 text-body">Simple kitchen tips, pantry ideas, and recipes for your table.</p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
        </div>
      </div>
    </main>
  )
}

export function BlogPostPage() {
  const { slug } = useParams()
  const post = blogPosts.find((item) => item.slug === slug)

  if (!post) {
    return (
      <main className="flex min-h-[55vh] flex-col items-center justify-center px-4 py-16 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Journal</p>
        <h1 className="mt-2 font-heading text-3xl font-bold text-heading">Article not found</h1>
        <p className="mt-2 text-body">That article isn’t available in this preview.</p>
        <Link
          className="mt-6 inline-flex rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-primary-dark"
          to="/blog"
        >
          Back to the journal
        </Link>
      </main>
    )
  }

  return (
    <main className="min-h-[60vh] bg-cream py-10 md:py-14">
      <article className="mx-auto max-w-[900px] px-4 sm:px-6">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm text-body">
          <Link className="transition hover:text-primary" to="/">Home</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <Link className="transition hover:text-primary" to="/blog">Blog</Link>
          <span aria-hidden="true" className="px-2">/</span>
          <span aria-current="page" className="text-heading">{post.title}</span>
        </nav>
        <header className="mb-7">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">{post.category} · {post.readingTime}</p>
          <h1 className="font-heading text-3xl font-bold leading-tight text-heading sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-lg leading-7 text-body">{post.excerpt}</p>
        </header>
        <img
          alt=""
          className="mb-8 h-64 w-full rounded-2xl object-cover sm:h-96"
          src={post.image}
        />
        <div className="space-y-5 text-base leading-7 text-body">
          {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <Link className="mt-9 inline-flex text-sm font-semibold text-primary transition hover:text-primary-dark" to="/blog">
          ← All journal articles
        </Link>
      </article>
    </main>
  )
}
