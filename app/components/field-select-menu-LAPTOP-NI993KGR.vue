<script setup lang="ts">
import { computed } from 'vue';
import type { Field } from '~/constants/contactos';

/**
 * Port of `app/src/modules/settings/routes/data-model/fields/components/field-select-menu.vue`
 * (Directus v11.4.1). `Editar Campo` points at `/settings/data-model/:collection/:field` in the
 * original; here it points at the data model page of this panel
 * (`Configuración → Datos → Modelo de datos`).
 */
const props = defineProps<{
	field: Field;
	noDelete?: boolean;
}>();

defineEmits<{
	toggleVisibility: [];
	duplicate: [];
	delete: [];
	setWidth: ['half' | 'full' | 'fill'];
}>();

const isPrimaryKey = computed(() => props.field.schema?.is_primary_key === true);

const duplicable = computed(() => isPrimaryKey.value === false);
</script>

<template>
	<v-menu show-arrow placement="bottom-end">
		<template #activator="{ toggle }">
			<v-icon clickable name="more_vert" @click="toggle" />
		</template>

		<v-list>
			<v-list-item to="/configuracion/datos/modelo">
				<v-list-item-icon><v-icon name="edit" /></v-list-item-icon>
				<v-list-item-content> Editar Campo </v-list-item-content>
			</v-list-item>

			<v-list-item :disabled="duplicable === false" clickable @click="$emit('duplicate')">
				<v-list-item-icon>
					<v-icon name="content_copy" />
				</v-list-item-icon>
				<v-list-item-content>Duplicar Campo</v-list-item-content>
			</v-list-item>

			<v-list-item clickable @click="$emit('toggleVisibility')">
				<template v-if="field.meta?.hidden !== true">
					<v-list-item-icon><v-icon name="visibility_off" /></v-list-item-icon>
					<v-list-item-content>Oculto en Detalle</v-list-item-content>
				</template>
				<template v-else>
					<v-list-item-icon><v-icon name="visibility" /></v-list-item-icon>
					<v-list-item-content>Mostrar en Detalle</v-list-item-content>
				</template>
			</v-list-item>

			<v-divider />

			<v-list-item clickable :disabled="field.meta?.width === 'half'" @click="$emit('setWidth', 'half')">
				<v-list-item-icon><v-icon name="border_vertical" /></v-list-item-icon>
				<v-list-item-content>Ancho a la Mitad</v-list-item-content>
			</v-list-item>

			<v-list-item clickable :disabled="field.meta?.width === 'full'" @click="$emit('setWidth', 'full')">
				<v-list-item-icon><v-icon name="border_right" /></v-list-item-icon>
				<v-list-item-content>Ancho completo</v-list-item-content>
			</v-list-item>

			<v-list-item clickable :disabled="field.meta?.width === 'fill'" @click="$emit('setWidth', 'fill')">
				<v-list-item-icon><v-icon name="aspect_ratio" /></v-list-item-icon>
				<v-list-item-content>Llenar ancho</v-list-item-content>
			</v-list-item>

			<v-divider />

			<v-list-item
				clickable
				class="danger"
				:disabled="field.schema?.is_primary_key === true || noDelete"
				@click="$emit('delete')"
			>
				<v-list-item-icon><v-icon name="delete" /></v-list-item-icon>
				<v-list-item-content> Borrar Campo </v-list-item-content>
			</v-list-item>
		</v-list>
	</v-menu>
</template>

<style scoped>
.v-list-item.danger {
	--v-list-item-color: var(--theme--danger);
	--v-list-item-color-hover: var(--theme--danger);
	--v-list-item-icon-color: var(--theme--danger);
}
</style>
