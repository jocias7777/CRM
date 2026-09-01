import { useLocalStorage as useVueUseLocalStorage } from '@vueuse/core';
import type { Ref } from 'vue';

/** Same shape as `app/src/composables/use-local-storage.ts` in Directus. */
export function useLocalStorage<T>(key: string, defaultValue: T): { data: Ref<T> } {
	return { data: useVueUseLocalStorage<T>(`directus-${key}`, defaultValue) as Ref<T> };
}
