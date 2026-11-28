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

export interface ReviewDistribution {
  "1": number
  "2": number
  "3": number
  "4": number
  "5": number
}

export interface ProductReviewSummary {
  average: number
  count: number
  distribution: ReviewDistribution
}

interface ReviewListResponse {
  reviews?: ProductReview[]
  total?: number
  summary?: ProductReviewSummary
  available?: boolean
}

/**
 * Public review listing proxied from DistributionCenter. Reviews are owned by
 * the catalog service, so this composable never touches Capital's database.
 */
export function useProductReviews(slug: string) {
  const loading = ref(false)
  const error = ref<string | null>(null)
  const reviews = ref<ProductReview[]>([])
  const summary = ref<ProductReviewSummary | null>(null)
  const available = ref(true)
  const page = ref(1)
  const totalPages = ref(1)

  const limit = 10

  async function fetchReviews() {
    loading.value = true
    error.value = null
    try {
      const offset = (page.value - 1) * limit
      const data = await $fetch<ReviewListResponse>(`/api/products/${slug}/reviews`, {
        query: { limit, offset },
      })
      reviews.value = data.reviews || []
      summary.value = data.summary || null
      available.value = data.available !== false
      const total = Number(data.total ?? reviews.value.length) || 0
      totalPages.value = Math.max(1, Math.ceil(total / limit))
    } catch (e: any) {
      error.value = e?.data?.statusMessage || e?.message || "Failed to fetch reviews"
    } finally {
      loading.value = false
    }
  }

  function nextPage() {
    if (page.value >= totalPages.value) return
    page.value++
    fetchReviews()
  }

  function prevPage() {
    if (page.value <= 1) return
    page.value--
    fetchReviews()
  }

  async function refresh() {
    await fetchReviews()
  }

  return {
    reviews: computed(() => reviews.value),
    summary: computed(() => summary.value),
    available: computed(() => available.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    page: computed(() => page.value),
    totalPages: computed(() => totalPages.value),
    fetchReviews,
    refresh,
    nextPage,
    prevPage,
  }
}
