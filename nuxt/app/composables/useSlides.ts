import type { SlideCard } from '~/types/SlideCard'
import { loadSlidesOnServer } from '~/utils/loadSlides.server'

export function useSlides() {
  return useAsyncData('slides', () => loadSlides())
}

async function loadSlides(): Promise<SlideCard[]> {
  if (import.meta.server) {
    // Capture the request before any await. Nuxt composables lose their
    // instance after the first await inside useAsyncData.
    return loadSlidesOnServer(useRequestURL(), useRequestEvent())
  }

  return $fetch<SlideCard[]>(`/slides.json?t=${Date.now()}`)
}
