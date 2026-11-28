import {
  findDistributionProductId,
  getDistributionReviews,
} from "#server/utils/distribution"
import { emptyReviewSummary, mapReview, mapReviewSummary } from "#server/utils/reviews"

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, "slug")
  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: "Missing slug parameter" })
  }

  const query = getQuery(event)
  const limit = Math.min(Number(query.limit) || 10, 50)
  const offset = Math.max(Number(query.offset) || 0, 0)

  setHeader(event, "cache-control", "public, max-age=30, stale-while-revalidate=120")

  // Reviews are owned by DistributionCenter and keyed by its product UUID.
  // Products without a catalog link (for example GoatCraft) simply have no
  // review surface instead of failing the whole page.
  const productId = await findDistributionProductId(event, slug)
  if (!productId) {
    return {
      reviews: [],
      total: 0,
      limit,
      offset,
      summary: emptyReviewSummary(),
      available: false,
    }
  }

  const page = await getDistributionReviews(productId, { limit, offset })
  return {
    reviews: (page.data || []).map(review => mapReview(slug, review)),
    total: Number(page.total ?? 0),
    limit: Number(page.limit ?? limit),
    offset: Number(page.offset ?? offset),
    summary: mapReviewSummary(page.summary),
    available: true,
  }
})
