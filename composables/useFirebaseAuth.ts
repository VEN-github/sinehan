import { useFirebaseAuth as useVueFireAuth } from 'vuefire'
import type { Auth } from 'firebase/auth'

export function useFirebaseAuth(): Auth | null {
  return useVueFireAuth() ?? null
}
