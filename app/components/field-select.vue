<script setup lang="ts">
import { computed, ref } from 'vue';
import Draggable from 'vuedraggable';
import type { Field } from '~/constants/contactos';
import { hideDragImage } from '~/utils/hide-drag-image';

/**
 * Port of `app/src/modules/settings/routes/data-model/fields/components/field-select.vue`
 * (Directus v11.4.1): the field of the data model grid — drag handle, monospace key with the
 * required star, the interface name that fades in on hover, the `vpn_key` / `report_problem` /
 * `visibility_off` icons and the related-collection link, plus its menu and the duplicate and
 * delete dialogs. The nested `draggable` for fields of local type `group` is kept with the same
 * `vuedraggable` the original uses (`force-fallback`, `fallback-on-body`, `invert-swap`,
 * `hideDragImage`), so a group's children re-sort exactly like they do in Directus.
 *
 * `fieldsStore.updateField` / `createField` / `deleteField` of the original become emits the
 * parent (`data-fields.vue`) applies to the mock schema; clicking the label routes to
 * `Configuración → Datos → Modelo de datos`, the page that stands in for
 * `/settings/data-model/:collection/:field`.
 */
const props = withDefaults(
	defineProps<{
		field: Field;
		disabled?: boolean;
		fields?: Field[];
		collections?: string[];
	}>(),
	{ fields: () => [], collections: () => [] },
);

const emit = defineEmits<{
	toggleVisibility: [];
	setWidth: ['half' | 'full' | 'fill'];
	duplicate: [{ field: string; collection: string }];
	delete: [];
	setNestedSort: [Field[]];
}>();

const interfaceName = computed(() => props.field.interfaceName ?? null);

const hidden = computed(() => props.field.meta?.hidden === true);

const nestedFields = computed(() => props.fields.filter((field) => field.meta?.group === props.field.field));

/**
 * `localType === 'group'` of the original (`getLocalTypeForField`, true for an alias field whose
 * `meta.special` includes `group`). No field of the mock schema is a group, so this always renders
 * the plain `v-input` branch below — the nested `Draggable` stays wired for a field that is one.
 */
const isGroup = computed(() => props.field.meta?.group === undefined && nestedFields.value.length > 0);

const showRelatedCollectionLink = computed(() => !!props.field.relatedTo);

const deleteActive = ref(false);
const deleting = ref(false);

const duplicateActive = ref(false);
const duplicating = ref(false);
const duplicateName = ref(`${props.field.field}_copy`);
const duplicateTo = ref(props.field.collection);

const collectionItems = computed(() => props.collections.map((collection) => ({ text: collection, value: collection })));

function deleteField() {
	if (deleting.value) return;

	deleting.value = true;
	emit('delete');
	deleting.value = false;
	deleteActive.value = false;
}

function saveDuplicate() {
	if (duplicateName.value === null || duplicating.value) return;

	duplicating.value = true;
	emit('duplicate', { field: duplicateName.value, collection: duplicateTo.value });
	duplicating.value = false;
	duplicateActive.value = false;
}

function onGroupSortChange(fields: Field[]) {
	const updates = fields.map((field) => ({
		...field,
		meta: field.meta ? { ...field.meta, group: props.field.field } : field.meta,
	}));

	emit('setNestedSort', updates);
}
</script>

<template>
	<div class="field-select" :class="field.meta?.width || 'full'">
		<v-input v-if="disabled" disabled class="field">
			<template #prepend>
				<v-icon v-tooltip="'Los campos del sistema están bloqueados y no pueden ser editados'" name="lock" />
			</template>

			<template #input>
				<div v-tooltip="`${field.name} (${field.type})${interfaceName ? ` - ${interfaceName}` : ''}`" class="label">
					<div class="label-inner">
						<span class="name">{{ field.field }}</span>
						<span v-if="interfaceName" class="interface">{{ interfaceName }}</span>
					</div>
				</div>
			</template>
		</v-input>

		<template v-else>
			<Draggable
				v-if="isGroup"
				class="field-grid group full nested"
				:model-value="nestedFields"
				handle=".drag-handle"
				:group="{ name: 'fields' }"
				:set-data="hideDragImage"
				:animation="150"
				item-key="field"
				v-bind="{ 'force-fallback': true, 'fallback-on-body': true, 'invert-swap': true }"
				@update:model-value="onGroupSortChange"
			>
				<template #header>
					<div class="header full">
						<v-icon class="drag-handle" name="drag_indicator" @click.stop />
						<span class="name">
							{{ field.field }}
							<v-icon v-if="field.meta?.required === true" name="star" class="required" sup filled />
						</span>
						<v-icon v-if="hidden" v-tooltip="'Campo oculto'" name="visibility_off" class="hidden-icon" small />
						<field-select-menu
							:field="field"
							:no-delete="nestedFields.length > 0"
							@toggle-visibility="$emit('toggleVisibility')"
							@set-width="$emit('setWidth', $event)"
							@duplicate="duplicateActive = true"
							@delete="deleteActive = true"
						/>
					</div>
				</template>

				<template #item="{ element }">
					<field-select
						:field="element"
						:fields="fields"
						:collections="collections"
						@set-nested-sort="$emit('setNestedSort', $event)"
					/>
				</template>
			</Draggable>

			<v-input v-else class="field" :class="{ hidden }" readonly>
				<template #prepend>
					<v-icon class="drag-handle" name="drag_indicator" @click.stop />
				</template>

				<template #input>
					<router-link
						v-tooltip="`${field.name} (${field.type})${interfaceName ? ` - ${interfaceName}` : ''}`"
						class="label"
						to="/configuracion/datos/modelo"
					>
						<div class="label-inner">
							<span class="name">
								{{ field.field }}
								<v-icon v-if="field.meta?.required === true" name="star" class="required" sup filled />
							</span>
							<span v-if="field.meta" class="interface">{{ interfaceName }}</span>
							<span v-else class="interface">Sólo Base de Datos: Clic para Configurar</span>
						</div>
					</router-link>
				</template>

				<template #append>
					<div class="icons">
						<v-icon v-if="field.schema && field.schema.is_primary_key" v-tooltip="'Llave Primaria'" name="vpn_key" small />
						<v-icon
							v-if="!field.meta"
							v-tooltip="'Sólo Base de Datos: Clic para Configurar'"
							name="report_problem"
							class="unmanaged"
							small
						/>
						<v-icon v-if="hidden" v-tooltip="'Campo oculto'" name="visibility_off" class="hidden-icon" small />

						<router-link v-if="showRelatedCollectionLink" :to="field.relatedTo!">
							<v-icon name="open_in_new" class="link-icon" small />
						</router-link>

						<field-select-menu
							:field="field"
							@toggle-visibility="$emit('toggleVisibility')"
							@set-width="$emit('setWidth', $event)"
							@duplicate="duplicateActive = true"
							@delete="deleteActive = true"
						/>
					</div>
				</template>
			</v-input>

			<v-dialog v-model="duplicateActive" @esc="duplicateActive = false">
				<v-card class="duplicate">
					<v-card-title>¿Dónde le gustaría duplicar este campo?</v-card-title>
					<v-card-text>
						<div class="form-grid">
							<div class="field">
								<span class="type-label">Colección</span>
								<v-select v-model="duplicateTo" class="monospace" :items="collectionItems" />
							</div>

							<div class="field">
								<span class="type-label">Campo</span>
								<v-input v-model="duplicateName" class="monospace" autofocus />
							</div>
						</div>
					</v-card-text>
					<v-card-actions>
						<v-button secondary @click="duplicateActive = false"> Cancelar </v-button>
						<v-button :disabled="duplicateName === null" :loading="duplicating" @click="saveDuplicate">
							Duplicado
						</v-button>
					</v-card-actions>
				</v-card>
			</v-dialog>

			<v-dialog v-model="deleteActive" @esc="deleteActive = false">
				<v-card>
					<v-card-title>
						¿Estás seguro que quieres eliminar el campo "{{ field.field }}"? Esta acción no se puede deshacer.
					</v-card-title>
					<v-card-actions>
						<v-button secondary @click="deleteActive = false">Cancelar</v-button>
						<v-button :loading="deleting" kind="danger" @click="deleteField">Eliminar</v-button>
					</v-card-actions>
				</v-card>
			</v-dialog>
		</template>
	</div>
</template>

<style lang="scss" scoped>
.field-select {
	--input-height: 40px;
	--theme--form--field--input--padding: 8px;
}

.full,
.fill {
	grid-column: 1 / span 2;
}

.v-input.monospace {
	--v-input-font-family: var(--theme--fonts--monospace--font-family);
}

.v-select.monospace {
	--v-select-font-family: var(--theme--fonts--monospace--font-family);
}

.v-icon {
	--v-icon-color: var(--theme--foreground-subdued);
	--v-icon-color-hover: var(--foreground);

	&.hidden-icon {
		--v-icon-color-hover: var(--theme--foreground-subdued);
	}

	&.unmanaged {
		--v-icon-color: var(--theme--warning);
		--v-icon-color-hover: var(--theme--warning);
	}

	&.link-icon:hover {
		--v-icon-color: var(--theme--foreground);
	}
}

.drag-handle {
	cursor: grab !important;
}

.duplicate {
	.type-label {
		margin-bottom: 4px;
	}

	.duplicate-field + .duplicate-field {
		margin-bottom: 32px;
	}
}

.group {
	position: relative;
	min-height: var(--theme--form--field--input--height);
	padding: var(--theme--form--field--input--padding);
	padding-top: 40px;
	padding-bottom: 16px;
	border-radius: var(--theme--border-radius);

	> * {
		position: relative;
		z-index: 2;
	}

	&::before {
		position: absolute;
		top: 0;
		left: -2px;
		z-index: 1;
		width: 4px;
		height: 100%;
		background-color: var(--theme--primary);
		border-radius: 2px;
		content: '';
	}

	&::after {
		position: absolute;
		top: 0;
		left: 0;
		z-index: 1;
		width: 100%;
		height: 100%;
		background-color: var(--theme--primary);
		opacity: 0.1;
		content: '';
	}

	.header {
		position: absolute;
		top: 0;
		left: 0;
		display: flex;
		align-items: center;
		width: 100%;
		margin-bottom: 8px;
		padding-top: 8px;
		color: var(--theme--primary);
		font-family: var(--theme--fonts--monospace--font-family);

		.drag-handle {
			--v-icon-color: var(--theme--primary);

			margin-right: 8px;
		}

		.name {
			flex-grow: 1;
		}
	}
}

.field-grid {
	position: relative;
	display: grid;
	grid-gap: 8px;
	grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);

	& + & {
		margin-top: 8px;
	}

	&.nested {
		.field :deep(.input) {
			border: var(--theme--border-width) solid var(--theme--primary-subdued);
		}
	}
}

.field {
	&.v-input :deep(.input) {
		border: var(--theme--border-width) solid var(--theme--border-color-subdued);
	}

	&.v-input :deep(.input:hover) {
		border: var(--theme--border-width) solid var(--theme--form--field--input--border-color-hover);
	}

	.label {
		display: flex;
		flex-grow: 1;
		align-items: center;
		align-self: stretch;
		overflow: hidden;
		cursor: pointer;

		.label-inner {
			overflow: hidden;
			white-space: nowrap;
			text-overflow: ellipsis;

			.name {
				margin-right: 8px;
				font-family: var(--theme--fonts--monospace--font-family);
			}

			.interface {
				display: none;
				color: var(--theme--foreground-subdued);
				font-family: var(--theme--fonts--monospace--font-family);
				opacity: 0;
				transition: opacity var(--fast) var(--transition);

				@media (min-width: 600px) {
					display: initial;
				}
			}
		}
	}

	&:hover {
		.label {
			.interface {
				opacity: 1;
			}
		}
	}
}

.icons {
	* + *:not(:last-child) {
		margin-left: 8px;
	}
}

.spacer {
	flex-grow: 1;
}

.form-grid {
	--theme--form--row-gap: 24px;
}

.required {
	position: relative;
	left: -8px;
	color: var(--theme--primary);
}

.sortable-ghost {
	border-radius: var(--theme--border-radius);
	outline: 2px dashed var(--theme--primary);

	> * {
		opacity: 0;
	}
}
</style>
