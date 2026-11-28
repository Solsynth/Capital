import { auth } from "#server/utils/auth"
import { findDistributionProductId, saveDistributionReview } from "#server/utils/distribution"
import { getSolarToken } from "#server/utils/sn"
import { mapReview } from "#server/utils/reviews"

const MAX_COMMENT_LENGTH = 4000

export default defineEventHandler(async (event) => {
  const session = await auth.api.getSession({ headers: event.headers })
  if (!session) {
    throw createError({ statusCode: 401, statusMessage: "Not authenticated" })
  }

  const slug = getRouterParam(event, "slug")
  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: "Missing slug parameter" })
  }

  const productId = await findDistributionProductId(event, slug)
  if (!productId) {
    throw createError({
      statusCode: 503,
      statusMessage: `DistributionCenter product ID is not configured for ${slug}`,
    })
  }

  const body = await readBody(event)
  const rating = Number(body?.rating)
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw createError({ statusCode: 400, statusMessage: "Rating must be an integer between 1 and 5" })
  }

  // `comment` is the DistributionCenter field; accept `content` from older
  // clients so a stale tab can still edit its review.
  const comment = String(body?.comment ?? body?.content ?? "").trim()
  if (comment.length > MAX_COMMENT_LENGTH) {
    throw createError({
      statusCode: 400,
      statusMessage: `Comment must be at most ${MAX_COMMENT_LENGTH} characters`,
    })
  }

  const accessToken = await getSolarToken(session.user.id)
  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: "Solar Network account is not linked" })
  }

  const review = await saveDistributionReview(productId, accessToken, { rating, comment })
  return { review: mapReview(slug, review) }
})
