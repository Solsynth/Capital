import { auth } from "#server/utils/auth"
import {
  findDistributionProductId,
  getDistributionReviewForAccount,
} from "#server/utils/distribution"
import { getSolarToken } from "#server/utils/sn"
import { mapReview } from "#server/utils/reviews"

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
    return { review: null, available: false }
  }

  const accessToken = await getSolarToken(session.user.id)
  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: "Solar Network account is not linked" })
  }

  const review = await getDistributionReviewForAccount(productId, accessToken)
  return {
    review: review ? mapReview(slug, review) : null,
    available: true,
  }
})
