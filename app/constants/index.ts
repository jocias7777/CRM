/** Layout sizes from `app/src/views/private/private-view.vue` (Directus v11.4.1). */
export const SIZES = {
	moduleBarWidth: 60,
	minModuleNavWidth: 220,
	minContentWidth: 590,
	collapsedSidebarWidth: 60,
	overlaySpace: 60,
} as const;

/** Mock project settings — replaces the Directus `server` / `settings` stores. */
export const PROJECT = {
	project_name: 'Vaciones S.A',
	project_descriptor: 'CRM',
	project_color: '#017737',
	/** Set to an imported image URL to replace the logo of the module bar and the login screen. */
	project_logo: null as string | null,
	project_url: null as string | null,
};
