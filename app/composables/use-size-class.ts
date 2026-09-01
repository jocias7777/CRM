import { computed, type ComputedRef } from 'vue';

/** Port of `useSizeClass` from `@directus/composables`. */
export interface SizeProps {
	xSmall?: boolean;
	small?: boolean;
	large?: boolean;
	xLarge?: boolean;
}

export function useSizeClass<T>(props: T & SizeProps): ComputedRef<string | null> {
	return computed<string | null>(() => {
		if (props.xSmall) return 'x-small';
		if (props.small) return 'small';
		if (props.large) return 'large';
		if (props.xLarge) return 'x-large';
		return null;
	});
}
