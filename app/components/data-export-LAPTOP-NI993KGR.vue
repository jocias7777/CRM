<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue';
import type { FilterRule } from './search-filter.vue';
import { CONTACTOS_COLLECTION, CONTACTOS_FIELDS } from '~/constants/contactos';

/**
 * Content of `Contactos → Importar / Exportar → Exportar CSV`.
 *
 * Port of the export form of `app/src/views/private/components/export-sidebar-detail.vue`
 * (Directus v11.4.1) — the `export-fields` grid the original renders inside its `v-drawer`, field
 * for field and in the same order: formato y límite, ubicación y carpeta, el `v-notice` que cuenta
 * lo que se va a exportar, el divisor, campo y dirección de ordenamiento, búsqueda de texto,
 * filtro y campos. Below it sit the `Exportar Elementos` button and the `Descargar Página como CSV`
 * link of the sidebar detail itself.
 *
 * The pieces that talk to the API are the mock ones: the item count comes from
 * `app/constants/contactos.ts` instead of the aggregate query, `interface-system-field` and
 * `interface-system-fields` read that same schema, and `interface-system-filter` is the
 * `search-filter` this panel already uses for the header search.
 */
const collectionInfo = CONTACTOS_COLLECTION;

const fields = CONTACTOS_FIELDS;

const primaryKeyField = computed(() => fields.find((field) => field.schema?.is_primary_key));

/** `info.queryLimit` of the server store — unlimited unless the project sets a cap */
const queryLimitMax = Infinity;
const defaultLimit = 25;

const exportSettings = reactive({
	limit: defaultLimit as number | null,
	filter: [] as FilterRule[],
	search: null as string | null,
	fields: fields.filter((field) => field.type !== 'alias').map((field) => field.field),
	sort: `${primaryKeyField.value?.field ?? ''}`,
});

const format = ref('csv');
const location = ref('download');
const folder = ref<string | null>(null);

const lockedToFiles = ref<{ previousLocation: string } | null>(null);

const itemCount = ref<number | undefined>(collectionInfo.itemCount);
const itemCountTotal = ref<number | undefined>(collectionInfo.itemCount);
const itemCountLoading = ref(false);

watch(
	() => exportSettings.limit,
	() => {
		if (exportSettings.limit === null) return;

		if (exportSettings.limit < -1) {
			exportSettings.limit = -1;
		}

		if (!Number.isNaN(exportSettings.limit) && !Number.isInteger(exportSettings.limit)) {
			exportSettings.limit = Math.round(exportSettings.limit);
		}
	},
);

const exportCount = computed(() => {
	const limit = exportSettings.limit === null || exportSettings.limit === -1 ? Infinity : exportSettings.limit;
	return itemCount.value !== undefined ? Math.min(itemCount.value, limit) : limit;
});

watch(
	exportCount,
	() => {
		const queryLimitThreshold = exportCount.value > queryLimitMax;
		const batchThreshold = exportCount.value >= 2500;

		if (queryLimitThreshold || batchThreshold) {
			lockedToFiles.value = {
				previousLocation: lockedToFiles.value?.previousLocation ?? location.value,
			};

			location.value = 'files';
		} else if (lockedToFiles.value) {
			location.value = lockedToFiles.value.previousLocation;
			lockedToFiles.value = null;
		}
	},
	{ immediate: true },
);

const sortDirection = computed({
	get() {
		return exportSettings.sort.startsWith('-') ? 'DESC' : 'ASC';
	},
	set(newDirection: 'ASC' | 'DESC') {
		if (newDirection === 'ASC') {
			if (exportSettings.sort.startsWith('-')) {
				exportSettings.sort = exportSettings.sort.substring(1);
			}
		} else {
			if (exportSettings.sort.startsWith('-') === false) {
				exportSettings.sort = `-${exportSettings.sort}`;
			}
		}
	},
});

const sortField = computed({
	get() {
		if (exportSettings.sort.startsWith('-')) return exportSettings.sort.substring(1);
		return exportSettings.sort;
	},
	set(newSortField: string) {
		exportSettings.sort = newSortField;
	},
});

/** `interface-system-field` builds the very same list out of the collection schema */
const sortFieldItems = computed(() => fields.map((field) => ({ text: field.name, value: field.field })));

/** Fields the header search offers, so the filter reads the same names as the rest of the module */
const filterFields = computed(() => fields.map((field) => ({ text: field.name, value: field.field })));

const exporting = ref(false);

/** `n()` of vue-i18n, with the locale of the panel */
const numberFormat = new Intl.NumberFormat('es-419');
const n = (value: number) => numberFormat.format(value);

const formatLabel = computed(() => format.value.toUpperCase());

function startExport() {
	if (exporting.value) return;

	exporting.value = true;
	setTimeout(() => (exporting.value = false), 1200);
}
</script>

<template>
	<div class="export">
		<div class="export-fields">
			<div class="field half-left">
				<p class="type-label">Formato</p>
				<v-select
					v-model="format"
					:items="[
						{ text: 'CSV', value: 'csv' },
						{ text: 'JSON', value: 'json' },
						{ text: 'XML', value: 'xml' },
						{ text: 'YAML', value: 'yaml' },
					]"
				/>
			</div>

			<div class="field half-right">
				<p class="type-label">Límite</p>
				<v-input v-model="exportSettings.limit" type="number" :min="-1" :step="1" placeholder="Ilimitado" />
			</div>

			<div class="field half-left">
				<p class="type-label">Exportar ubicación</p>
				<v-select
					v-model="location"
					:disabled="lockedToFiles !== null"
					:items="[
						{ value: 'download', text: 'Bajar Archivo' },
						{ value: 'files', text: 'Biblioteca de Archivos' },
					]"
				/>
			</div>

			<div class="field half-right">
				<p class="type-label">Carpeta</p>
				<folder-picker v-if="location === 'files'" v-model="folder" />
				<v-notice v-else>No disponible para descargas locales</v-notice>
			</div>

			<v-notice class="full" :type="lockedToFiles ? 'warning' : 'info'">
				<div>
					<p v-if="itemCountLoading">Cargando...</p>

					<p v-else-if="exportCount === 0">
						No hay artículos para exportar. Ajuste la configuración de exportación y/o agregue elementos a la
						colección.
					</p>

					<p v-else-if="itemCountTotal && exportCount >= itemCountTotal">
						Exportando todos los elementos ({{ n(itemCountTotal) }}) de {{ collectionInfo.name }}.
					</p>

					<p v-else-if="itemCountTotal && exportCount < itemCountTotal">
						Se exportará {{ n(exportCount) }} de {{ n(itemCountTotal) }} elementos dentro de
						{{ collectionInfo.name }}.
					</p>

					<p v-if="lockedToFiles">
						Esta exportación se procesará por lotes. Una vez completado, el archivo {{ formatLabel }} se guardará en la
						Biblioteca de Archivos.
					</p>

					<p v-else-if="location === 'files'">
						Una vez creado el archivo {{ formatLabel }}, se guardará en la Biblioteca de Archivos.
					</p>

					<p v-else>Una vez creado el archivo {{ formatLabel }}, se descargará en su dispositivo.</p>
				</div>
			</v-notice>

			<v-divider />

			<div class="field half-left">
				<p class="type-label">Elegir campo</p>
				<v-select v-model="sortField" :items="sortFieldItems" />
			</div>
			<div class="field half-right">
				<p class="type-label">Dirección de Ordenamiento</p>
				<v-select
					v-model="sortDirection"
					:items="[
						{ value: 'ASC', text: 'Ordenar ascendente' },
						{ value: 'DESC', text: 'Orden descendente' },
					]"
				/>
			</div>

			<div class="field full">
				<p class="type-label">Búsqueda de texto</p>
				<v-input v-model="exportSettings.search" placeholder="Buscar" />
			</div>
			<div class="field full">
				<p class="type-label">Filtro</p>
				<search-filter v-model="exportSettings.filter" :fields="filterFields" />
			</div>
			<div class="field full">
				<p class="type-label">Campos</p>
				<system-fields v-model="exportSettings.fields" :fields="fields" allow-select-all />
			</div>

			<div class="field full actions">
				<v-button small full-width :loading="exporting" @click="startExport">
					<v-icon :name="location === 'download' ? 'download' : 'start'" left />
					{{ location === 'download' ? 'Bajar Archivo' : 'Iniciar Exportación' }}
				</v-button>

				<button v-tooltip.bottom="'Este diseño no soporta la descarga de la página actual.'" class="download-local" disabled>
					Descargar Página como CSV
				</button>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
@use 'mixins';

/*
 * `.content` / `.content .main` of `app/src/components/v-drawer.vue` — the export form always
 * renders inside that drawer in the original, capped at its own 856px, with the drawer's own
 * padding and "Page Content Spacing" (15px / 24px line height). Capped here the same way so the
 * form doesn't stretch to the full width of the content area the way the table layout does.
 */
.export {
	--content-padding: 16px;
	--content-padding-bottom: 32px;
	--theme--form--row-gap: 52px;

	max-width: 856px;
	padding: var(--content-padding);
	padding-bottom: var(--content-padding-bottom);
	font-size: 15px;
	line-height: 24px;

	@media (min-width: 600px) {
		--content-padding: 32px;
		--content-padding-bottom: 132px;
	}
}

.export-fields {
	@include mixins.form-grid;

	--folder-picker-background-color: var(--theme--background-subdued);
	--folder-picker-color: var(--theme--background-normal);

	.v-divider {
		grid-column: 1 / span 2;
	}
}

.actions {
	margin-top: 8px;
}

:deep(.v-button) .button:disabled {
	--v-button-background-color-disabled: var(--theme--background-accent);
}

.download-local {
	color: var(--theme--foreground-subdued);
	text-align: center;
	display: block;
	width: 100%;
	margin-top: 8px;
	transition: color var(--fast) var(--transition);

	&:hover {
		color: var(--theme--primary);
	}

	&:disabled {
		color: var(--theme--foreground-subdued);
		cursor: not-allowed;
	}
}
</style>
