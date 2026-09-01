import { useSessionStorage } from '@vueuse/core';
import { useAppStore } from './use-app-store';

/**
 * The open sections of the right hand sidebar. Directus keeps this ref inside
 * `sidebar-detail-group.vue`; it is lifted here so a header button can open a given section, the way
 * the Directus layout / export buttons do.
 *
 * The values are the section titles, because that is what `sidebar-detail` registers as its
 * groupable value.
 */
export const openDetail = useSessionStorage<string[]>('sidebar-open-detail', []);

export const useSidebarStore = () => {
	const appStore = useAppStore();

	return {
		openDetail,
		open(title?: string) {
			appStore.sidebarOpen = true;
			if (title) openDetail.value = [title];
		},
	};
};
