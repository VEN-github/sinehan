import { ref } from 'vue'
import type { Ref } from 'vue'
import type { User } from 'firebase/auth'
import { useCurrentUser as useVueFireCurrentUser } from 'vuefire'

export function useCurrentUser(): Ref<User | null | undefined> {
  if (import.meta.server) {
    return ref<User | null | undefined>(null)
  }

  return useVueFireCurrentUser()
}
