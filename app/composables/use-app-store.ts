import { reactive } from 'vue';

/** Stand-in for the parts of `@directus/stores`' app store the shell uses. */
const store = reactive({
	sidebarOpen: false,
	fullScreen: false,
	notificationsDrawerOpen: false,
});

export const useAppStore = () => store;
