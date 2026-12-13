<script setup lang="ts">
const route = useRoute()
const config = useRuntimeConfig()

const slideUrl = computed(() => {
  if (!route.params.slideId) return undefined
  // Keep the trailing slash before the query so the static index.html is hit
  // instead of Vite treating the path as a JS module.
  return `/slides/${route.params.slideId}/?t=${Date.now()}`
})

const { data: slides, error } = await useSlides()

if (error.value) {
  throw error.value
}

const slide = computed(() => slides.value?.find((item) => item.id === route.params.slideId))

if (!slide.value) {
  throw createError({ statusCode: 404 })
}

const formatedDateString = computed<string | undefined>(() => {
  if (!slide.value?.date) return undefined
  const date = new Date(slide.value?.date)
  return date.toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
})

useHead({
  title: slide.value?.title || 'Slide',
  meta: [
    {
      name: 'description',
      content: slide.value?.info || '',
    },
    {
      name: 'og:title',
      content: slide.value?.title || '',
    },
    {
      name: 'og:description',
      content: slide.value?.info || '',
    },
    {
      name: 'og:image',
      content: slide.value?.thumbnail ? `${config.public.siteUrl}${slide.value?.thumbnail}` : '',
    },
    {
      name: 'twitter:title',
      content: slide.value?.title || '',
    },
  ],
})
</script>

<template>
  <div>
    <p class="text-sm text-gray-400 mb-1">{{ formatedDateString }}</p>
    <div class="flex gap-4 mb-3">
      <h2 class="text-3xl font-bold">{{ slide?.title }}</h2>
      <CopyLinkIcon :link="slide?.link || ''" :size="'2.5em'" class="w-6 h-6 shrink-0" />
    </div>
    <p class="text-lg text-gray-400 mb-6">{{ slide?.info }}</p>
    <div class="w-full max-w-5xl mx-auto mb-4">
      <div class="aspect-video w-full">
        <iframe v-if="slideUrl" :key="slideUrl" :src="slideUrl" class="w-full h-full shadow-lg" />
      </div>
    </div>
  </div>
</template>
