<script setup lang="ts">
import { computed } from 'vue';

/**
 * Port of `app/src/displays/color/color.vue` (Directus v11.4.1). The original uses `color-js` to
 * decide whether the dot needs a border against the page background; that check is left out.
 */
const props = withDefaults(
	defineProps<{
		value?: string | null;
		defaultColor?: string | null;
	}>(),
	{
		value: null,
		defaultColor: '#B0BEC5',
	},
);

const color = computed(() => props.value ?? props.defaultColor);
</script>

<template>
	<div class="color-dot">
		<value-null v-if="value === null && defaultColor === null" />
		<div class="dot" />
	</div>
</template>

<style lang="scss" scoped>
.color-dot {
	display: inline-flex;
	align-items: center;

	.dot {
		display: inline-block;
		flex-shrink: 0;
		width: 12px;
		height: 12px;
		background-color: v-bind(color);
		border-radius: 6px;
	}
}
</style>
