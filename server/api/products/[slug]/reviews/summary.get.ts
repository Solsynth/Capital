import { findDistributionProductId, getDistributionReviews } from "#server/utils/distribution"
import { emptyReviewSummary, mapReviewSummary } from "#server/utils/reviews"

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug")
  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: "Missing slug parameter" })
  }

  const productId = await findDistributionProductId(event, slug)
  if (!productId) {
    return { summary: emptyReviewSummary(), available: false }
  }

  setHeader(event, "cache-control", "public, max-age=60, stale-while-revalidate=300")

  const page = await getDistributionReviews(productId, { limit: 1, offset: 0 })
  return { summary: mapReviewSummary(page.summary), available: true }
})
