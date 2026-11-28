<script setup lang="ts">
import { User as UserIcon } from "@lucide/vue"
import StarRating from "./StarRating.vue"

interface Props {
  id: string
  authorName?: string
  authorNick?: string | null
  authorImage?: string | null
  rating: number
  comment?: string
  createdAt: Date | string
}

const props = withDefaults(defineProps<Props>(), {
  authorName: "",
  authorNick: null,
  authorImage: null,
  comment: "",
})

const { t, locale } = useI18n()

const displayName = computed(
  () => props.authorNick || props.authorName || t("reviews.anonymous"),
)

const formattedDate = computed(() =>
  new Intl.DateTimeFormat(locale.value === "zh" ? "zh-CN" : "en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(props.createdAt)),
)
</script>

<template>
  <article class="review">
    <header class="review-head">
      <span v-if="authorImage" class="review-avatar">
        <img :src="authorImage" :alt="''" loading="lazy" decoding="async">
      </span>
      <span v-else class="review-avatar review-avatar-empty" aria-hidden="true">
        <UserIcon class="avatar-glyph" />
      </span>

      <div class="review-ident">
        <span class="review-name">{{ displayName }}</span>
        <span class="review-meta">
          <StarRating :model-value="rating" size="xs" readonly />
        </span>
      </div>

      <time class="mono review-date" :datetime="String(createdAt)">{{ formattedDate }}</time>
    </header>

    <p v-if="comment" class="review-body">
      {{ comment }}
    </p>
  </article>
</template>

<style scoped>
.review {
  padding-block: 1.15rem;
  border-bottom: 1px solid var(--color-line-soft);
}

.review-head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.review-avatar {
  display: flex;
  width: 1.75rem;
  height: 1.75rem;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  border-radius: 999px;
  background: var(--color-base-300);
}

.review-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-glyph {
  width: 0.875rem;
  height: 0.875rem;
  color: var(--color-faint);
}

.review-ident {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
}

.review-name {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-base-content);
}

.review-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.review-date {
  margin-left: auto;
  color: var(--color-faint);
}

.review-body {
  margin: 0.55rem 0 0;
  font-size: 0.9375rem;
  line-height: 1.65;
  color: var(--color-dim);
  white-space: pre-wrap;
}
</style>
