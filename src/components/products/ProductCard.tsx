import { Link } from 'react-router-dom'
import type { Product } from '@core/types'
import { formatProductStatus } from '@core/utils/format'
import { StatusBadge } from '@/components/ui/States'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="surface group flex h-full flex-col rounded-2xl p-6 shadow-[var(--shadow-soft)] transition duration-300 hover:-translate-y-1 hover:border-teal/35">
      <div className="mb-5 flex items-start justify-between gap-3">
        <StatusBadge>{formatProductStatus(product.status)}</StatusBadge>
        <span className="text-xs font-medium tracking-wide text-ink/45 uppercase dark:text-foam/45">
          {product.category}
        </span>
      </div>
      <h3 className="font-display text-xl font-semibold tracking-tight">
        <Link
          to={`/products/${product.slug}`}
          className="transition hover:text-teal-deep dark:hover:text-teal-bright"
        >
          {product.name}
        </Link>
      </h3>
      <p className="mt-2 text-sm font-medium text-teal-deep dark:text-teal-bright">
        {product.tagline}
      </p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65 dark:text-foam/65">
        {product.description}
      </p>
      <Link
        to={`/products/${product.slug}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition group-hover:text-teal-deep dark:text-foam dark:group-hover:text-teal-bright"
      >
        View details
        <span aria-hidden className="transition group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </article>
  )
}
