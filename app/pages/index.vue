<script setup lang="ts">
import HeroSection from '../components/Landing/HeroSection.vue'
import StatsSection from '../components/Landing/StatsSection.vue'
import ProductsSection from '../components/Landing/ProductsSection.vue'
import UpdatesSection from '../components/Landing/UpdatesSection.vue'

const { t, locale } = useI18n()
const lang = computed(() => locale.value)

definePageMeta({
  description: '',
})

useSeoMeta({
  title: () => `${t('seo.home.title')}`,
  description: () => t('seo.home.description'),
})

defineOgImage('UniOgImage', {
  title: t('seo.siteName'),
  description: t('seo.home.description'),
})

// Schema.org Structured Data for Homepage
useSchemaOrg([
  defineWebPage({
    name: () => t('seo.home.title'),
    description: () => t('seo.home.description'),
    url: 'https://solsynth.dev',
  }),
  defineOrganization({
    name: 'Solsynth',
    url: 'https://solsynth.dev',
    logo: 'https://solsynth.dev/favicon-64.png',
    sameAs: [
      'https://github.com/solsynth',
    ],
  }),
])

const { data: products } = await useAsyncData(`products-home-${lang.value}`, async () => {
  const allProducts = await queryCollection('products')
    .where('path', 'LIKE', `/products/${lang.value}/%`)
    .all()

  return sortProducts(allProducts.map(p => ({
    id: p.path.replace(`/products/${lang.value}/`, ''),
    title: p.title || '',
    description: p.description || '',
    icon: p.icon || '',
    background: p.background || '',
    url: p.url,
    repo: p.repo,
    hasPage: p.hasPage ?? false,
    tags: p.tags || [],
    series: p.series,
    color: p.color,
    version: p.version,
    releasedDate: p.releasedDate,
  })))
})
</script>

<template>
  <div>
    <HeroSection />
    <StatsSection />
    <ProductsSection :products="products || []" />
    <UpdatesSection />
  </div>
</template>
