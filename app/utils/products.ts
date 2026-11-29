const FEATURED_PRODUCT_SLUGS = ['solar-network', 'maid-kit', 'groovy-box'] as const

interface SortableProduct {
  slug?: string
  id?: string
  title: string
  releasedDate?: string
}

function getFeaturedIndex(product: SortableProduct): number {
  const key = product.slug ?? product.id ?? ''
  return FEATURED_PRODUCT_SLUGS.indexOf(key as (typeof FEATURED_PRODUCT_SLUGS)[number])
}

function getReleaseTimestamp(releasedDate?: string): number {
  if (!releasedDate) return Number.NEGATIVE_INFINITY
  const timestamp = Date.parse(releasedDate)
  return Number.isNaN(timestamp) ? Number.NEGATIVE_INFINITY : timestamp
}

/**
 * Orders products with featured items first (Solian, MaidKit, GroovyBox),
 * followed by remaining products sorted by release date descending.
 */
export function sortProducts<T extends SortableProduct>(products: T[]): T[] {
  return [...products].sort((a, b) => {
    const aFeatured = getFeaturedIndex(a)
    const bFeatured = getFeaturedIndex(b)

    if (aFeatured !== -1 || bFeatured !== -1) {
      if (aFeatured === -1) return 1
      if (bFeatured === -1) return -1
      return aFeatured - bFeatured
    }

    const timeDiff = getReleaseTimestamp(b.releasedDate) - getReleaseTimestamp(a.releasedDate)
    if (timeDiff !== 0) return timeDiff

    return a.title.localeCompare(b.title)
  })
}
