import {
  findDistributionProductId,
  getDistributionReviews,
} from "#server/utils/distribution"
import { cached } from "#server/utils/cache"
import { emptyReviewSummary, mapReviewSummary } from "#server/utils/reviews"

function reviewSummaryFor(productId: string) {
  return cached(`distribution-review-summary:${productId}`, 60_000, async () => {
    const page = await getDistributionReviews(productId, { limit: 1, offset: 0 })
    return mapReviewSummary(page.summary)
  })
}

export default defineEventHandler(async (event) => {
  setHeader(event, "cache-control", "public, max-age=60, stale-while-revalidate=300")
  const query = getQuery(event)
  const rawSlugs = typeof query.slugs === "string" ? query.slugs : ""
  const slugs = [...new Set(rawSlugs.split(",").map(slug => slug.trim()).filter(Boolean))]

  if (slugs.length > 100) {
    throw createError({ statusCode: 400, statusMessage: "Too many product slugs" })
  }

  const results = await Promise.all(slugs.map(async (slug) => {
    const productId = await findDistributionProductId(event, slug)
    if (!productId) return [slug, emptyReviewSummary()] as const
    try {
      return [slug, await reviewSummaryFor(productId)] as const
    } catch {
      return [slug, emptyReviewSummary()] as const
    }
  }))

  return { summaries: Object.fromEntries(results) }
})
