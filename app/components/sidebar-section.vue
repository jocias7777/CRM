<script setup lang="ts">
import { reactive } from 'vue';
import type { SidebarField, SidebarSection } from '~/config/types';

/**
 * Renders one section of the right hand sidebar with the markup Directus v11.4.1 uses in
 * `refresh-sidebar-detail.vue` / `archive-sidebar-detail.vue` / `layout-sidebar-detail.vue`:
 * a `.page-description` paragraph and a `.fields` form grid of `.field.full` blocks.
 */
const { section } = defineProps<{ section: SidebarSection }>();

/** Local state for the controls, keyed by field index. */
const state = reactive<Record<number, any>>(
	Object.fromEntries((section.fields ?? []).map((field, index) => [index, initial(field)])),
);

function initial(field: SidebarField) {
	if (field.type === 'select' || field.type === 'radio') return field.value ?? null;
	if (field.type === 'checkbox') return field.value ?? false;
	return null;
}
</script>

<template>
	<sidebar-detail :icon="section.icon" :title="section.title" :badge="section.badge" :close="section.close">
		<div v-if="section.description" class="page-description">{{ section.description }}</div>

		<div v-if="section.fields?.length" class="fields">
			<template v-for="(field, index) in section.fields" :key="index">
				<v-divider v-if="field.type === 'divider'" />

				<div v-else class="field full">
					<p v-if="(field.type === 'select' || field.type === 'radio') && field.label" class="type-label">
						{{ field.label }}
					</p>

					<v-select v-if="field.type === 'select'" v-model="state[index]" :items="field.options">
						<template v-if="field.icon" #prepend>
							<v-icon :name="field.icon" />
						</template>
					</v-select>

					<template v-else-if="field.type === 'radio'">
						<v-radio
							v-for="option in field.options"
							:key="String(option.value)"
							:value="option.value"
							:label="option.text"
							:model-value="state[index]"
							@update:model-value="state[index] = $event"
						/>
					</template>

					<v-checkbox v-else-if="field.type === 'checkbox'" v-model="state[index]" :label="field.label" />

					<v-button v-else-if="field.type === 'button'" small full-width>
						<v-icon v-if="field.icon" :name="field.icon" small left />
						{{ field.label }}
					</v-button>
				</div>
			</template>
		</div>
	</sidebar-detail>
</template>

<style lang="scss" scoped>
@use 'mixins';

.fields {
	--theme--form--row-gap: 24px;

	@include mixins.form-grid;

	.type-label {
		font-size: 1rem;
	}

	.v-radio + .v-radio {
		margin-top: 8px;
	}

	.v-checkbox {
		margin-top: 8px;
	}
}
</style>
