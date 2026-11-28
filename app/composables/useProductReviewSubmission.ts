interface MyReview {
  id: string
  rating: number
  comment: string
  createdAt: string
  updatedAt: string
}

interface ReviewInput {
  rating: number
  comment?: string
}

function isUnauthorized(error: any): boolean {
  return error?.statusCode === 401 || error?.status === 401 || error?.response?.status === 401
}

/**
 * The signed-in account's own review. Express keeps one review per account and
 * product, so submitting again edits the existing row instead of creating a
 * duplicate.
 */
export function useProductReviewSubmission(slug: string) {
  const loading = ref(false)
  const submitting = ref(false)
  const signedIn = ref(true)
  const myReview = ref<MyReview | null>(null)
  const error = ref<string | null>(null)

  async function fetchMyReview() {
    loading.value = true
    error.value = null
    try {
      const data = await $fetch<{ review: MyReview | null; available?: boolean }>(
        `/api/products/${slug}/reviews/mine`,
      )
      myReview.value = data.review || null
      signedIn.value = true
    } catch (e: any) {
      if (isUnauthorized(e)) {
        signedIn.value = false
        myReview.value = null
      } else {
        error.value = e?.data?.statusMessage || e?.message || "Failed to fetch your review"
      }
    } finally {
      loading.value = false
    }
  }

  async function submit(input: ReviewInput) {
    submitting.value = true
    error.value = null
    try {
      const data = await $fetch<{ review: MyReview }>(`/api/products/${slug}/reviews`, {
        method: "POST",
        body: { rating: input.rating, comment: input.comment ?? "" },
      })
      myReview.value = data.review
      signedIn.value = true
      return data.review
    } catch (e: any) {
      if (isUnauthorized(e)) signedIn.value = false
      error.value = e?.data?.statusMessage || e?.message || "Failed to submit review"
      throw e
    } finally {
      submitting.value = false
    }
  }

  async function remove() {
    submitting.value = true
    error.value = null
    try {
      await $fetch(`/api/products/${slug}/reviews/mine`, { method: "DELETE" })
      myReview.value = null
    } catch (e: any) {
      if (isUnauthorized(e)) signedIn.value = false
      error.value = e?.data?.statusMessage || e?.message || "Failed to delete review"
      throw e
    } finally {
      submitting.value = false
    }
  }

  return {
    myReview: computed(() => myReview.value),
    loading: computed(() => loading.value),
    submitting: computed(() => submitting.value),
    signedIn: computed(() => signedIn.value),
    error: computed(() => error.value),
    fetchMyReview,
    submit,
    remove,
  }
}
