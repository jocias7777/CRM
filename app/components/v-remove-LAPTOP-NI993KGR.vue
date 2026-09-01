<script setup lang="ts">
import { computed } from 'vue';

/**
 * Port of `app/src/components/v-remove.vue` (Directus v11.4.1). The relational half of the original
 * (`use-relation-m2o` / `-o2m` / `-m2m` / `-m2a`, which decides whether removing an item needs the
 * confirmation dialog) depends on the item stores of Directus and is left out: what is kept is the
 * icon, its tooltip and the deselect / remove distinction the import file picker uses.
 */
const { deselect, disabled } = defineProps<{
	deselect?: boolean;
	disabled?: boolean;
	button?: boolean;
}>();

defineEmits(['action']);

const icon = computed(() => (deselect ? 'close' : 'delete'));

const tooltip = computed(() => {
	if (disabled) return null;
	if (deselect) return 'Deseleccionar';
	return 'Eliminar elemento';
});
</script>

<template>
	<v-button v-if="button" v-tooltip="tooltip" v-bind="$attrs" icon rounded :disabled @click.stop="$emit('action')">
		<v-icon :name="icon" :disabled />
	</v-button>

	<v-icon v-else v-tooltip="tooltip" v-bind="$attrs" :name="icon" :disabled clickable @click.stop="$emit('action')" />
</template>

<style lang="scss" scoped>
/*

	Available Variables:

		--v-remove-color  [var(--v-icon-color)]
		--v-remove-color-hover  [var(--theme--danger)]

*/

.v-icon {
	--v-icon-color: var(--v-remove-color, var(--v-icon-color));

	&.has-click:hover,
	.v-button:hover & {
		color: var(--v-remove-color-hover, var(--theme--danger));
	}
}
</style>
