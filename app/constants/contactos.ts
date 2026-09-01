/**
 * Mock schema and revision history of the `contactos` collection, standing in for the Directus
 * `fields` store (`useCollection` / `fieldsStore.getFieldsForCollection`), the `/revisions`
 * endpoint and the `/folders` endpoint that feed `Contactos → Importar / Exportar`.
 *
 * Field keys and names are the ones the Contactos module already uses in `app/config/modules.ts`
 * (`filterFields`, orden de la vista) and en `app/constants/companies.ts`.
 */

/** Subset of the `@directus/types` `Field` that `field-select.vue` actually reads. */
export interface FieldMeta {
	width?: 'half' | 'full' | 'fill';
	hidden?: boolean;
	required?: boolean;
	group?: string | null;
	/** Locked field of a system collection — rendered read only above the grid */
	system?: boolean;
	/** Key of the interface extension; only used to tell a managed field from a db-only one */
	interface?: string;
}

export interface FieldSchema {
	is_primary_key?: boolean;
	foreign_key_table?: string | null;
}

export interface Field {
	collection: string;
	field: string;
	name: string;
	/** `t(field.type)` in the original — already translated here, as everything else is */
	type: string;
	meta: FieldMeta | null;
	schema: FieldSchema | null;
	/** `useExtension('interface', …).name` in the original */
	interfaceName: string | null;
	/** Page of this panel the `open_in_new` icon of a relational field links to */
	relatedTo?: string;
}

const COLLECTION = 'contactos';

/** Name and item count `useCollection` / the export aggregate of the original would return. */
export const CONTACTOS_COLLECTION = {
	collection: COLLECTION,
	name: 'Contactos',
	itemCount: 1284,
};

export const CONTACTOS_FIELDS: Field[] = [
	{
		collection: COLLECTION,
		field: 'id',
		name: 'ID',
		type: 'Entero',
		meta: { interface: 'input', width: 'half', hidden: true },
		schema: { is_primary_key: true },
		interfaceName: 'Entrada',
	},
	{
		collection: COLLECTION,
		field: 'status',
		name: 'Estado',
		type: 'Cadena',
		meta: { interface: 'select-dropdown', width: 'half' },
		schema: {},
		interfaceName: 'Lista Desplegable',
	},
	{
		collection: COLLECTION,
		field: 'name',
		name: 'Nombre',
		type: 'Cadena',
		meta: { interface: 'input', width: 'half', required: true },
		schema: {},
		interfaceName: 'Entrada',
	},
	{
		collection: COLLECTION,
		field: 'email',
		name: 'Correo electrónico',
		type: 'Cadena',
		meta: { interface: 'input', width: 'half', required: true },
		schema: {},
		interfaceName: 'Entrada',
	},
	{
		collection: COLLECTION,
		field: 'phone',
		name: 'Teléfono',
		type: 'Cadena',
		meta: { interface: 'input', width: 'half' },
		schema: {},
		interfaceName: 'Entrada',
	},
	{
		collection: COLLECTION,
		field: 'company',
		name: 'Empresa',
		type: 'Entero',
		meta: { interface: 'select-dropdown-m2o', width: 'half' },
		schema: { foreign_key_table: 'empresas' },
		interfaceName: 'Muchos a Uno',
		relatedTo: '/contactos/empresas',
	},
	{
		collection: COLLECTION,
		field: 'segment',
		name: 'Segmento',
		type: 'Cadena',
		meta: { interface: 'select-dropdown', width: 'half' },
		schema: {},
		interfaceName: 'Lista Desplegable',
	},
	{
		collection: COLLECTION,
		field: 'tag',
		name: 'Etiqueta',
		type: 'Cadena',
		meta: { interface: 'tags', width: 'half' },
		schema: {},
		interfaceName: 'Etiquetas',
	},
	{
		collection: COLLECTION,
		field: 'owner',
		name: 'Propietario',
		type: 'Entero',
		meta: { interface: 'select-dropdown-m2o', width: 'half' },
		schema: { foreign_key_table: 'usuarios' },
		interfaceName: 'Muchos a Uno',
		relatedTo: '/usuarios',
	},
	{
		collection: COLLECTION,
		field: 'list',
		name: 'Lista',
		type: 'Cadena',
		meta: { interface: 'select-dropdown', width: 'half' },
		schema: {},
		interfaceName: 'Lista Desplegable',
	},
	{
		collection: COLLECTION,
		field: 'notes',
		name: 'Notas',
		type: 'Texto',
		meta: { interface: 'input-multiline', width: 'full' },
		schema: {},
		interfaceName: 'Área de Texto',
	},
	{
		collection: COLLECTION,
		field: 'created',
		name: 'Fecha de alta',
		type: 'Registro de tiempo',
		meta: { interface: 'datetime', width: 'half', hidden: true },
		schema: {},
		interfaceName: 'Fecha/hora',
	},
	{
		collection: COLLECTION,
		field: 'last_activity',
		name: 'Última actividad',
		type: 'Registro de tiempo',
		meta: { interface: 'datetime', width: 'half' },
		schema: {},
		interfaceName: 'Fecha/hora',
	},
	{
		collection: COLLECTION,
		field: 'source_file',
		name: 'Archivo de origen',
		type: 'Cadena',
		/** Column present in the database but never configured — `report_problem` in the original */
		meta: null,
		schema: {},
		interfaceName: null,
	},
];

/** One revision of `revisions-date-group.vue` (`RevisionsByDate` of `@/types/revisions`). */
export interface Revision {
	id: number;
	/** `revision.activity.action` — drives the color of the dot and the header message */
	action: 'create' | 'update' | 'delete' | 'revert';
	/** How many keys of `revision.delta` survive `getRevisionFields` — the count of the header */
	fieldCount: number;
	/** `format(timestamp, t('date-fns_time'))` → `h:mm:ss a` */
	time: string;
	/** `userName(revision.activity.user)`, or `null` for `t('private_user')` */
	user: string | null;
}

export interface RevisionsByDate {
	dateFormatted: string;
	revisions: Revision[];
}

/**
 * What `/revisions` would return for the imports and exports of `contactos`, grouped the way
 * `use-revisions.ts` groups them: `Hoy`, `Ayer` and then `MMM d` (`date-fns_date_short_no_year`).
 */
export const CONTACTOS_REVISIONS: RevisionsByDate[] = [
	{
		dateFormatted: 'Hoy',
		revisions: [
			{ id: 812, action: 'update', fieldCount: 6, time: '4:12:07 PM', user: 'Lucía Ramírez' },
			{ id: 811, action: 'create', fieldCount: 9, time: '11:48:33 AM', user: 'Lucía Ramírez' },
			{ id: 810, action: 'update', fieldCount: 1, time: '9:05:56 AM', user: 'Andrés Molina' },
		],
	},
	{
		dateFormatted: 'Ayer',
		revisions: [
			{ id: 809, action: 'delete', fieldCount: 0, time: '6:31:02 PM', user: 'Sofía Cabrera' },
			{ id: 808, action: 'revert', fieldCount: 4, time: '5:57:41 PM', user: 'Sofía Cabrera' },
			{ id: 807, action: 'update', fieldCount: 12, time: '1:20:18 PM', user: null },
			{ id: 806, action: 'create', fieldCount: 9, time: '8:44:09 AM', user: 'Diego Fuentes' },
		],
	},
	{
		dateFormatted: 'ago 26',
		revisions: [
			{ id: 805, action: 'update', fieldCount: 3, time: '7:15:30 PM', user: 'Andrés Molina' },
			{ id: 804, action: 'create', fieldCount: 9, time: '10:02:14 AM', user: 'Lucía Ramírez' },
		],
	},
];

/** Total the `/revisions` aggregate returns — the badge and the pagination of the original. */
export const CONTACTOS_REVISIONS_COUNT = 87;

/** What `/folders` would return, for the `folder-picker` of the export form. */
export interface Folder {
	id: string;
	name: string;
	children: Folder[];
}

export const FILE_FOLDERS: Folder[] = [
	{
		id: 'exportaciones',
		name: 'Exportaciones',
		children: [
			{ id: 'exportaciones-contactos', name: 'Contactos', children: [] },
			{ id: 'exportaciones-empresas', name: 'Empresas', children: [] },
			{ id: 'exportaciones-pipeline', name: 'Pipeline', children: [] },
		],
	},
	{ id: 'importaciones', name: 'Importaciones', children: [] },
	{ id: 'plantillas', name: 'Plantillas', children: [] },
	{ id: 'reportes', name: 'Reportes', children: [] },
];
