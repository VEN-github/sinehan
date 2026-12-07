import {
  browserLocalPersistence,
  browserPopupRedirectResolver,
  indexedDBLocalPersistence
} from 'firebase/auth'
import { useFirebaseApp, VueFireAuthWithDependencies } from 'vuefire'

export default defineNuxtPlugin({
  name: 'vuefire-auth-client',
  setup(nuxtApp) {
    VueFireAuthWithDependencies({
      dependencies: {
        persistence: [indexedDBLocalPersistence, browserLocalPersistence],
        popupRedirectResolver: browserPopupRedirectResolver
      }
    })(useFirebaseApp(), nuxtApp.vueApp)
  }
})
