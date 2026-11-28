import { auth } from "#server/utils/auth"
import { deleteDistributionReview, findDistributionProductId } from "#server/utils/distribution"
import { getSolarToken } from "#server/utils/sn"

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
    // Nothing can exist on the Express side without a product UUID, so the
    // delete is already satisfied.
    return { success: true }
  }

  const accessToken = await getSolarToken(session.user.id)
  if (!accessToken) {
    throw createError({ statusCode: 401, statusMessage: "Solar Network account is not linked" })
  }

  await deleteDistributionReview(productId, accessToken)
  return { success: true }
})
