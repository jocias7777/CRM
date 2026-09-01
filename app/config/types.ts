export interface TableColumn {
	text: string;
	value: string;
	width?: number;
	align?: 'left' | 'center' | 'right';
	sortable?: boolean;
	description?: string | null;
	/** How the cell renders: plain text, a `v-chip`, a formatted number or an amount */
	display?: 'text' | 'chip' | 'number' | 'currency';
	/** Lower numbers survive longer when the table has to drop columns to fit */
	priority?: number;
	/** Narrowest the column may get before it is dropped instead of squeezed */
	minWidth?: number;
}

export interface PageTable {
	columns: TableColumn[];
	rows: Record<string, any>[];
}

/** Which of the ported Directus views fills the content area of a page */
export type PageView =
	/** Import block of `export-sidebar-detail.vue` */
	| 'import'
	/** Export form of the `v-drawer` of `export-sidebar-detail.vue` */
	| 'export'
	/** `revisions-sidebar-detail.vue` and its date groups */
	| 'revisions'
	/** `fields-management.vue` of the data model settings */
	| 'fields';

export interface NavLink {
	name: string;
	icon: string;
	to: string;
	chip?: string;
	/** Renders the tabular layout in the content area of this page */
	table?: PageTable;
	/** Renders one of the ported Directus views in the content area of this page */
	view?: PageView;
}

export interface NavGroup {
	name: string;
	icon: string;
	to?: string;
	children: NavLink[];
}

export interface NavDivider {
	divider: true;
}

export type NavEntry = NavLink | NavGroup | NavDivider;

export const isGroup = (entry: NavEntry): entry is NavGroup => 'children' in entry;
export const isDivider = (entry: NavEntry): entry is NavDivider => 'divider' in entry;

/** What a header bar button does when clicked. */
export type HeaderActionBehaviour =
	/** Opens the confirm dialog Directus uses for batch actions */
	| 'dialog'
	/** Toggles the pressed state of the button */
	| 'toggle'
	/** Shows the button spinner for a moment, the way a refresh does */
	| 'loading'
	/** Opens the matching section of the right hand sidebar */
	| 'sidebar';

export interface HeaderAction {
	/** `search` renders the collapsible search field, `button` an icon action button */
	type?: 'search' | 'button';
	icon?: string;
	iconFilled?: boolean;
	tooltip?: string;
	kind?: 'normal' | 'info' | 'success' | 'warning' | 'danger';
	disabled?: boolean;
	behaviour?: HeaderActionBehaviour;
	/** dialog: title of the card */
	dialogTitle?: string;
	/** dialog: body copy of the card */
	dialogText?: string;
	/** dialog: label of the confirm button */
	confirmLabel?: string;
	/** sidebar: id of the section to open */
	sectionId?: string;
	/** toggle: whether it starts pressed */
	active?: boolean;
}

export interface HeaderPrimary {
	icon: string;
	label: string;
	tooltip?: string;
	dialogTitle?: string;
	dialogText?: string;
	confirmLabel?: string;
}

export type SidebarField =
	| {
			type: 'select';
			label?: string;
			icon?: string;
			value?: string | number | null;
			options: { text: string; value: string | number | null; icon?: string }[];
	  }
	| {
			type: 'radio';
			label?: string;
			value?: string | number | null;
			options: { text: string; value: string | number | null }[];
	  }
	| { type: 'checkbox'; label: string; value?: boolean }
	| { type: 'button'; label: string; icon?: string }
	| { type: 'divider' };

export interface SidebarSection {
	id: string;
	title: string;
	icon: string;
	badge?: boolean | string | number;
	/** Renders the close (X) control of the original `sidebar-detail` */
	close?: boolean;
	/** Paragraph rendered with the original `.page-description` styling */
	description?: string;
	fields?: SidebarField[];
}

export interface ModuleDefinition {
	id: string;
	name: string;
	icon: string;
	to: string;
	nav: NavEntry[];
	/** Fields offered by the inline filter of the header search */
	filterFields: { text: string; value: string }[];
	actions: HeaderAction[];
	primary?: HeaderPrimary;
	sidebar: SidebarSection[];
}

export interface ResolvedPage {
	module: ModuleDefinition;
	title: string;
	icon: string;
	path: string;
	table?: PageTable;
	view?: PageView;
}
