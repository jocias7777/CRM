<script setup lang="ts">
import { MODULES } from '~/config/modules';

/** Port of `app/src/views/private/components/module-bar.vue` (Directus v11.4.1). */
const modules = MODULES;

const route = useRoute();

/**
 * Directus nests every module page under the module route, so `router-link` keeps the button
 * highlighted on any sub page. Here the pages are resolved by a catch-all route, so the active
 * state is matched on the path prefix instead.
 */
const isModuleActive = (to: string) => route.path === to || route.path.startsWith(`${to}/`);
</script>

<template>
	<div class="module-bar">
		<module-bar-logo />

		<div class="modules">
			<v-button
				v-for="modulePart in modules"
				:key="modulePart.id"
				v-tooltip.right="modulePart.name"
				icon
				x-large
				:to="modulePart.to"
				:active="isModuleActive(modulePart.to)"
				tile
			>
				<v-icon :name="modulePart.icon" />
			</v-button>
		</div>

		<module-bar-avatar />
	</div>
</template>

<style lang="scss" scoped>
.module-bar {
	display: flex;
	flex-direction: column;
	width: 60px;
	height: 100%;
	background-color: var(--theme--navigation--modules--background);
	border-right: var(--theme--navigation--modules--border-width) solid var(--theme--navigation--modules--border-color);

	/* Explicitly render the border outside of the width of the bar itself */
	box-sizing: content-box;

	.modules {
		flex-grow: 1;
		overflow-x: hidden;
		overflow-y: auto;
	}

	.v-button {
		--v-button-color: var(--theme--navigation--modules--button--foreground);
		--v-button-color-hover: var(--theme--navigation--modules--button--foreground-hover);
		--v-button-color-active: var(--theme--navigation--modules--button--foreground-active);
		--v-button-background-color: var(--theme--navigation--modules--button--background);
		--v-button-background-color-hover: var(--theme--navigation--modules--button--background-hover);
		--v-button-background-color-active: var(--theme--navigation--modules--button--background-active);
	}
}
</style>
