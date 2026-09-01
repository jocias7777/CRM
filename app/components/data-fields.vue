<script setup lang="ts">
import { computed, ref } from 'vue';
import Draggable from 'vuedraggable';
import { CONTACTOS_COLLECTION, CONTACTOS_FIELDS, type Field } from '~/constants/contactos';
import { hideDragImage } from '~/utils/hide-drag-image';

/**
 * Content of `Contactos → Importar / Exportar → Mapeo de campos`.
 *
 * Port of `app/src/modules/settings/routes/data-model/fields/components/fields-management.vue`
 * (Directus v11.4.1): the two column grid of `field-select`s that maps every column of the
 * collection to its interface — draggable by its handle, exactly like the original (`vuedraggable`,
 * `animation: 150`, `force-fallback` + `fallback-on-body` + `invert-swap`, `hideDragImage` for the
 * transparent drag preview) —, the `Crear campo` button and the `Crear campo en modo avanzado` menu
 * with its types.
 *
 * `fieldsStore.updateFields` of the original — which patches `meta.sort` / `meta.group` through the
 * API — becomes local mutation of the mock schema of `app/constants/contactos.ts`; everything a
 * field's menu does (ancho, visibilidad, duplicar, borrar) runs the same way.
 */
const collection = CONTACTOS_COLLECTION.collection;

const fields = ref<Field[]>(CONTACTOS_FIELDS.map((field) => ({ ...field, meta: field.meta ? { ...field.meta } : null })));

const lockedFields = computed(() => fields.value.filter((field) => field.meta?.system === true));

const usableFields = computed(() => fields.value.filter((field) => field.meta?.system !== true));

const topLevelFields = computed(() => usableFields.value.filter((field) => field.meta?.group == null));

const collections = ['contactos', 'empresas', 'usuarios'];

const addOptions = [
	{ type: 'standard', icon: 'create', text: 'Campo Standar' },
	{ type: 'presentation', icon: 'scatter_plot', text: 'Presentación_y_Aliases' },
	{ type: 'group', icon: 'view_in_ar', text: 'Campo_Grupo' },
	{ divider: true },
	{ type: 'file', icon: 'photo', text: 'Un solo Archivo' },
	{ type: 'files', icon: 'collections', text: 'Múltiples Archivos' },
	{ divider: true },
	{ type: 'm2o', icon: 'call_merge', text: 'Relación Muchos a Uno' },
	{ type: 'o2m', icon: 'call_split', text: 'Relación Uno a Muchos' },
	{ type: 'm2m', icon: 'import_export', text: 'Relación Muchos a Muchos' },
	{ type: 'm2a', icon: 'gesture', text: 'Relación Muchos a Cualquiera' },
	{ divider: true },
	{ type: 'translations', icon: 'translate', text: 'Traducciónes' },
] as Array<{ type?: string; icon?: string; text?: string; divider?: boolean }>;

function setSort(sorted: Field[]) {
	for (const field of fields.value) {
		if (field.meta?.group != null) continue;
		field.meta = field.meta ? { ...field.meta, group: null } : field.meta;
	}

	const rest = fields.value.filter((field) => sorted.includes(field) === false);
	fields.value = [...sorted, ...rest];
}

function setNestedSort(updates: Field[]) {
	for (const update of updates) {
		const existing = fields.value.find((field) => field.field === update.field && field.collection === update.collection);
		if (existing) existing.meta = update.meta;
	}
}

function setWidth(field: Field, width: 'half' | 'full' | 'fill') {
	if (!field.meta) return;
	field.meta.width = width;
}

function toggleVisibility(field: Field) {
	if (!field.meta) return;
	field.meta.hidden = !field.meta.hidden;
}

function duplicateField(field: Field, edits: { field: string; collection: string }) {
	const index = fields.value.indexOf(field);

	fields.value.splice(index + 1, 0, {
		...field,
		field: edits.field,
		collection: edits.collection,
		name: edits.field,
		meta: field.meta ? { ...field.meta } : null,
		schema: {},
	});
}

function deleteField(field: Field) {
	fields.value = fields.value.filter((existing) => existing !== field);
}
</script>

<template>
	<div class="fields">
		<div class="fields-management">
			<div v-if="lockedFields.length > 0" class="field-grid">
				<field-select v-for="field in lockedFields" :key="field.field" disabled :field="field" />
			</div>

			<Draggable
				class="field-grid"
				:model-value="topLevelFields"
				handle=".drag-handle"
				:group="{ name: 'fields' }"
				:set-data="hideDragImage"
				item-key="field"
				:animation="150"
				v-bind="{ 'force-fallback': true, 'fallback-on-body': true, 'invert-swap': true }"
				@update:model-value="setSort"
			>
				<template #item="{ element }">
					<field-select
						:field="element"
						:fields="usableFields"
						:collections="collections"
						@set-width="setWidth(element, $event)"
						@toggle-visibility="toggleVisibility(element)"
						@duplicate="duplicateField(element, $event)"
						@delete="deleteField(element)"
						@set-nested-sort="setNestedSort"
					/>
				</template>
			</Draggable>

			<v-button full-width to="/configuracion/datos/modelo"> Crear campo </v-button>

			<v-menu show-arrow>
				<template #activator="{ toggle, active }">
					<button class="add-field-advanced" :dashed="!active" :class="{ active }" @click="toggle">
						Crear campo en modo avanzado
					</button>
				</template>
				<v-list>
					<template v-for="(option, index) in addOptions" :key="index">
						<v-divider v-if="option.divider === true" />
						<v-list-item v-else :to="`/configuracion/datos/modelo?type=${option.type}`">
							<v-list-item-icon>
								<v-icon :name="option.icon!" />
							</v-list-item-icon>
							<v-list-item-content>
								{{ option.text }}
							</v-list-item-content>
						</v-list-item>
					</template>
				</v-list>
			</v-menu>
		</div>
	</div>
</template>

<style lang="scss" scoped>
/* `.fields` of `app/src/modules/settings/routes/data-model/fields/fields.vue` — the settings page
   this content stands in for caps the field grid at 800px, so it doesn't stretch full width. */
.fields {
	max-width: 800px;
	margin-bottom: 48px;
	padding: var(--content-padding);
	padding-bottom: var(--content-padding-bottom);
}

.v-divider {
	margin: 32px 0;
}

.fields-management {
	margin-bottom: 24px;
}

.field-grid {
	position: relative;
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
	padding-bottom: 24px;
}

.field-select {
	margin: 4px;
}

.field-select:deep(.field-grid) {
	grid-gap: 0;
}

.field-select:deep(.field-grid.group.full.nested) {
	margin: 4px 0;

	.field-select {
		margin: 4px;
	}
}

.add-field-advanced {
	display: block;
	width: max-content;
	margin: 0 auto;
	margin-top: 8px;
	color: var(--theme--foreground-subdued);
	transition: color var(--fast) var(--transition);

	&:hover {
		color: var(--theme--foreground);
	}
}

.list-move {
	transition: transform 0.5s;
}
</style>
