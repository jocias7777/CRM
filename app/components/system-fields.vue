<script setup lang="ts">
import { computed } from 'vue';
import Draggable from 'vuedraggable';
import type { Field } from '~/constants/contactos';

/**
 * Port of `app/src/interfaces/_system/system-fields/system-fields.vue` (Directus v11.4.1) — the
 * `Campos` picker of the export form: the chosen fields as a `Draggable` of `v-list-item block`
 * rows with their drag handle and their close icon (`animation: 150`, `force-fallback`, exactly like
 * the original), and the `Añade un campo` menu below.
 *
 * The only dependency replaced is the field list of the menu: Directus mounts `v-field-list`
 * (schema driven, con búsqueda y funciones), here it is the flat list of the mock schema, the same
 * substitution `search-filter.vue` makes for `system-filter.vue`.
 */
const { fields: schema, allowSelectAll } = defineProps<{
	fields: Field[];
	allowSelectAll?: boolean;
}>();

const value = defineModel<string[]>({ default: () => [] });

const displayName = (key: string) => schema.find((field) => field.field === key)?.name ?? key;

const selected = computed<{ key: string; displayName: string }[]>({
	get() {
		return value.value.map((key) => ({ key, displayName: displayName(key) }));
	},
	set(updated) {
		value.value = updated.map((field) => field.key);
	},
});

const available = computed(() => schema.filter((field) => value.value.includes(field.field) === false));

const selectAllDisabled = computed(() => available.value.length === 0);

function addField(key: string) {
	value.value = [...new Set([...value.value, key])];
}

function addAll() {
	value.value = schema.map((field) => field.field);
}

function removeField(key: string) {
	value.value = value.value.filter((existing) => existing !== key);
}
</script>

<template>
	<div class="system-fields">
		<v-list v-if="selected.length === 0">
			<v-notice class="no-fields">No hay campos</v-notice>
		</v-list>

		<Draggable
			v-else
			v-model="selected"
			tag="v-list"
			item-key="key"
			handle=".drag-handle"
			v-bind="{ 'force-fallback': true }"
		>
			<template #item="{ element: field }">
				<v-list-item block>
					<v-icon name="drag_handle" class="drag-handle" left />
					<div class="name">{{ field.displayName }}</div>
					<div class="spacer" />
					<v-icon name="close" clickable @click="removeField(field.key)" />
				</v-list-item>
			</template>
		</Draggable>

		<v-menu placement="bottom-start" show-arrow>
			<template #activator="{ toggle }">
				<button class="toggle" @click="toggle">
					Añade un campo
					<v-icon name="expand_more" />
				</button>
			</template>

			<v-list :mandatory="false">
				<template v-if="allowSelectAll">
					<v-list-item clickable :disabled="selectAllDisabled" @click="addAll"> Seleccionar Todos </v-list-item>

					<v-divider />
				</template>

				<v-list-item v-for="field in available" :key="field.field" clickable @click="addField(field.field)">
					<v-list-item-content><v-text-overflow :text="field.name" /></v-list-item-content>
				</v-list-item>
			</v-list>
		</v-menu>
	</div>
</template>

<style lang="scss" scoped>
.toggle {
	color: var(--theme--primary);
	font-weight: 600;
	margin-left: 10px;
	margin-top: 6px;

	.v-icon {
		position: absolute;
	}
}

.v-notice.no-fields {
	background-color: var(--theme--background);
	border: var(--theme--border-width) solid var(--v-list-item-border-color, var(--theme--border-color-subdued));

	&::after {
		display: none;
	}
}
</style>
