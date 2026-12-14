import { setupServiceWorker } from '@schleegleixner/react-statamic-api/pwa/sw'

setupServiceWorker({
  offlineFallback: '/offline.html',
  // navigationPreload rejects offline on Android/Chrome before cache/fallback kicks in
  navigationPreload: false,
})
