<script setup lang="ts">
import ReviewCard from "./ReviewCard.vue"
import type { ProductReview } from "~/composables/useProductReviews"

interface Props {
  reviews: ProductReview[]
  loading?: boolean
  page?: number
  totalPages?: number
}

withDefaults(defineProps<Props>(), {
  loading: false,
  page: 1,
  totalPages: 1,
})

const emit = defineEmits<{
  nextPage: []
  prevPage: []
}>()

const { t } = useI18n()
</script>

<template>
  <div>
    <div v-if="loading" class="skeletons" aria-hidden="true">
      <div v-for="i in 3" :key="i" class="skeleton-row">
        <span class="skeleton skeleton-avatar" />
        <span class="skeleton skeleton-line" />
        <span class="skeleton skeleton-line short" />
      </div>
    </div>

    <p v-else-if="reviews.length === 0" class="list-empty">
      {{ t("reviews.noReviews") }}
    </p>

    <div v-else class="ledger-list">
      <ReviewCard
        v-for="review in reviews"
        :key="review.id"
        :id="review.id"
        :author-name="review.authorName"
        :author-nick="review.authorNick"
        :author-image="review.authorImage"
        :rating="review.rating"
        :comment="review.comment"
        :created-at="review.createdAt"
      />
    </div>

    <div v-if="totalPages > 1 && !loading" class="pager">
      <button
        type="button"
        class="btn btn-sm btn-ghost"
        :disabled="page <= 1"
        :aria-label="t('reviews.previousPage')"
        @click="emit('prevPage')"
      >
        ‹
      </button>
      <span class="mono pager-count">{{ page }} / {{ totalPages }}</span>
      <button
        type="button"
        class="btn btn-sm btn-ghost"
        :disabled="page >= totalPages"
        :aria-label="t('reviews.nextPage')"
        @click="emit('nextPage')"
      >
        ›
      </button>
    </div>
  </div>
</template>

<style scoped>
.skeletons {
  border-top: 1px solid var(--color-line-soft);
}

.skeleton-row {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding-block: 1.15rem;
  border-bottom: 1px solid var(--color-line-soft);
}

.skeleton-avatar {
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 999px;
}

.skeleton-line {
  height: 0.6rem;
  flex: 1;
}

.skeleton-line.short {
  flex: 0 0 4rem;
}

.list-empty {
  margin: 0;
  padding: 2.5rem 0;
  border-top: 1px solid var(--color-line-soft);
  font-size: 0.9375rem;
  color: var(--color-faint);
}

.ledger-list {
  border-top: 1px solid var(--color-line-soft);
}

.pager {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 1.5rem;
}

.pager-count {
  color: var(--color-faint);
}
</style>
