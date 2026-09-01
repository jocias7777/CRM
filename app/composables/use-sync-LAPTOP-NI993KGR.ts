import { computed, type WritableComputedRef } from 'vue';

/** Port of `useSync` from `@directus/composables`. */
export function useSync<T, K extends keyof T>(
	props: T,
	key: K,
	emit: (event: any, ...args: any[]) => void,
): WritableComputedRef<T[K]> {
	return computed<T[K]>({
		get() {
			return props[key];
		},
		set(value) {
			emit(`update:${String(key)}`, value);
		},
	});
}
