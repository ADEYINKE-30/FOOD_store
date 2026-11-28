import { Link } from 'react-router'
import type { BlogPost } from '../../data/blogData'

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
      <Link aria-label={`Read ${post.title}`} className="block h-52 overflow-hidden" to={`/blog/${post.slug}`}>
        <img
          alt=""
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
          src={post.image}
        />
      </Link>
      <div className="p-5">
        <div className="mb-3 flex items-center justify-between gap-3 text-xs font-semibold uppercase tracking-wide text-primary">
          <span>{post.category}</span>
          <span className="text-muted">{post.readingTime}</span>
        </div>
        <h3 className="font-heading text-lg font-semibold leading-snug text-heading">
          <Link className="transition hover:text-primary" to={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-6 text-body">{post.excerpt}</p>
        <Link
          className="mt-4 inline-flex text-sm font-semibold text-primary transition hover:text-primary-dark"
          to={`/blog/${post.slug}`}
        >
          Read article <span aria-hidden="true" className="ml-1">→</span>
        </Link>
      </div>
    </article>
  )
}
