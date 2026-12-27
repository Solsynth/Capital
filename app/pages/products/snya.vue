<script setup lang="ts">
import {
  Activity,
  Bell,
  BookOpen,
  Bot,
  Cable,
  FileText,
  Folder,
  Gauge,
  Globe,
  Image,
  MessageSquare,
  Shield,
  Zap,
} from '@lucide/vue'

const { t } = useI18n()
const localePath = useLocalePath()

const PRODUCT_SLUG = 'snya'
const REPO_URL = 'https://github.com/Solsynth/Persynth'

const aboutCards = computed(() => [
  { icon: Shield, title: t('snya.aboutCard.signIn.title'), desc: t('snya.aboutCard.signIn.desc') },
  { icon: Zap, title: t('snya.aboutCard.runs.title'), desc: t('snya.aboutCard.runs.desc') },
  { icon: Bot, title: t('snya.aboutCard.plugins.title'), desc: t('snya.aboutCard.plugins.desc') },
])

const featureKeys = [
  { icon: MessageSquare, key: 'conversation' },
  { icon: Gauge, key: 'models' },
  { icon: Image, key: 'attachments' },
  { icon: FileText, key: 'viewer' },
  { icon: Folder, key: 'groups' },
  { icon: Activity, key: 'context' },
  { icon: BookOpen, key: 'knowledge' },
  { icon: Bot, key: 'catalog' },
  { icon: Cable, key: 'plugins' },
  { icon: Bell, key: 'inbox' },
  { icon: Globe, key: 'search' },
] as const

const features = computed(() =>
  featureKeys.map(({ icon, key }) => ({
    icon,
    title: t(`snya.features.${key}.title`),
    desc: t(`snya.features.${key}.desc`),
  })),
)

definePageMeta({
  title: 'Snya',
  description:
    'A calm Solar Network companion — chat with Personality Core agents, with durable runs, memory, knowledge bases and plugins that load on demand.',
})

useSeoMeta({
  description: () => t('snya.tagline'),
})

defineOgImage('UniOgImage', {
  title: 'Snya',
  description: () => t('snya.tagline'),
  iconImage: '/images/snya/icon.png',
  backgroundImage: '/images/snya/main-visual.svg',
})
</script>

<template>
  <ProductLanding
    :slug="PRODUCT_SLUG"
    title="Snya"
    :tagline="t('snya.tagline')"
    icon="/images/snya/icon.png"
    background="/images/snya/main-visual.svg"
    :badges="[t('snya.badgeSolar'), t('snya.badgeRuns'), t('snya.badgeKnowledge')]"
    prompt="snya://oauth/callback"
    :primary-label="t('snya.download.btn')"
    :to="localePath(`/products/${PRODUCT_SLUG}/releases`)"
    :repo="REPO_URL"
    :about-title="t('snya.about.title')"
    :about-desc="t('snya.about.desc')"
    :about-cards="aboutCards"
    :features-title="t('snya.features.title')"
    :features-desc="t('snya.features.desc')"
    :features="features"
  />
</template>
