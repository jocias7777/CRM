<script setup lang="ts">
import { computed, ref } from 'vue';
import type { ResolvedPage } from '~/config/types';

/**
 * Renders one page of a module the same way `app/src/modules/content/routes/collection.vue` does in
 * Directus v11.4.1: header icon, breadcrumb headline, title, action buttons, module navigation and
 * sidebar sections. The content area renders the table or the ported view the page declares.
 */
const { page } = defineProps<{ page: ResolvedPage }>();

const search = ref<string | null>(null);
const createActive = ref(false);

const breadcrumb = computed(() => [{ name: page.module.name, to: page.module.to }]);

const sectionTitle = (id?: string) => page.module.sidebar.find((section) => section.id === id)?.title;
</script>

<template>
	<private-view :title="page.title">
		<template #title-outer:prepend>
			<v-button class="header-icon" rounded icon secondary disabled>
				<v-icon :name="page.icon" />
			</v-button>
		</template>

		<template #headline>
			<v-breadcrumb :items="breadcrumb" />
		</template>

		<template #actions>
			<template v-for="(action, index) in page.module.actions" :key="index">
				<search-input v-if="action.type === 'search'" v-model="search" :fields="page.module.filterFields" />

				<header-action v-else :action="action" :section-title="sectionTitle(action.sectionId)" />
			</template>

			<v-dialog v-if="page.module.primary" v-model="createActive" @esc="createActive = false">
				<template #activator="{ on }">
					<v-button v-tooltip.bottom="page.module.primary.label" rounded icon @click="on">
						<v-icon :name="page.module.primary.icon" />
					</v-button>
				</template>

				<v-card>
					<v-card-title>{{ page.module.primary.dialogTitle ?? page.module.primary.label }}</v-card-title>
					<v-card-text v-if="page.module.primary.dialogText">{{ page.module.primary.dialogText }}</v-card-text>

					<v-card-actions>
						<v-button secondary @click="createActive = false"> Cancelar </v-button>
						<v-button @click="createActive = false">
							{{ page.module.primary.confirmLabel ?? page.module.primary.label }}
						</v-button>
					</v-card-actions>
				</v-card>
			</v-dialog>
		</template>

		<template #navigation>
			<module-navigation :module="page.module" />
		</template>

		<layout-tabular v-if="page.table" :table="page.table" />
		<data-import v-else-if="page.view === 'import'" />
		<data-export v-else-if="page.view === 'export'" />
		<data-revisions v-else-if="page.view === 'revisions'" />
		<data-fields v-else-if="page.view === 'fields'" />

		<template #sidebar>
			<sidebar-section v-for="section in page.module.sidebar" :key="section.id" :section="section" />
		</template>
	</private-view>
</template>

<style scoped>
.header-icon {
	--v-button-color-disabled: var(--theme--foreground);
}
</style>
