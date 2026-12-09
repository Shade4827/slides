declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, unknown>
  export default component
}

// Narrow types for the assets binding read in `useSlides`. The full Worker
// types from `cf workers types` live in gitignored `.cloudflare/types` and are
// Worker globals, so they are not pulled into this Vue app tsconfig.
declare module 'cloudflare:workers' {
  export const env: {
    ASSETS?: {
      fetch: (request: Request) => Promise<Response>
    }
  }
}
