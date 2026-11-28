import type { DistributionReview, DistributionReviewSummary } from "./distribution"

const SOLAR_FILE_BASE = "https://api.solian.app/drive/files"

export interface ProductReview {
  id: string
  slug: string
  rating: number
  comment: string
  authorName: string
  authorNick: string | null
  authorImage: string | null
  createdAt: string
  updatedAt: string
}

export type ReviewDistribution = Record<"1" | "2" | "3" | "4" | "5", number>

export interface ProductReviewSummary {
  average: number
  count: number
  distribution: ReviewDistribution
}

function authorImage(review: DistributionReview): string | null {
  const picture = review.author_picture
  if (!picture) return null
  // The drive answers a bare file id with a fresh signed location, so prefer
  // the id over the cached URL express snapshotted with the review.
  if (picture.id) return `${SOLAR_FILE_BASE}/${picture.id}`
  return picture.url || null
}

export function mapReview(slug: string, review: DistributionReview): ProductReview {
  return {
    id: review.id,
    slug,
    rating: Number(review.rating) || 0,
    comment: review.comment || "",
    authorName: review.author_name || "",
    authorNick: review.author_nick || null,
    authorImage: authorImage(review),
    createdAt: review.created_at || new Date(0).toISOString(),
    updatedAt: review.updated_at || review.created_at || new Date(0).toISOString(),
  }
}

export function emptyReviewSummary(): ProductReviewSummary {
  return {
    average: 0,
    count: 0,
    distribution: { "1": 0, "2": 0, "3": 0, "4": 0, "5": 0 },
  }
}

export function mapReviewSummary(summary?: DistributionReviewSummary | null): ProductReviewSummary {
  const empty = emptyReviewSummary()
  if (!summary) return empty

  const distribution = { ...empty.distribution }
  for (const rating of [1, 2, 3, 4, 5] as const) {
    distribution[String(rating) as keyof ReviewDistribution] =
      Number(summary.distribution?.[String(rating)] ?? 0) || 0
  }

  return {
    average: Number(summary.average ?? 0) || 0,
    count: Number(summary.count ?? 0) || 0,
    distribution,
  }
}
