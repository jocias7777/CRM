<script setup lang="ts">
import { computed, ref } from 'vue';
import { CONTACTOS_REVISIONS, CONTACTOS_REVISIONS_COUNT } from '~/constants/contactos';

/**
 * Content of `Contactos → Importar / Exportar → Historial`.
 *
 * Port of `app/src/views/private/components/revisions-sidebar-detail.vue` (Directus v11.4.1): the
 * `v-progress-linear` of the load, the revisions grouped by date (`revisions-date-group` +
 * `revision-item`, con el punto de color por acción y su línea de tiempo), the `Creado
 * externamente` note that closes the last page and the `v-pagination` below it.
 *
 * `use-revisions.ts` pages the `/revisions` endpoint ten at a time and groups the result by day;
 * here the groups are the mock ones of `app/constants/contactos.ts` and only the paging is
 * simulated, so switching page shows the loading bar the original shows.
 */
const PAGE_SIZE = 10;

const revisionsCount: number = CONTACTOS_REVISIONS_COUNT;
const revisionsByDate = CONTACTOS_REVISIONS;

const loading = ref(false);
const page = ref(1);

const pagesCount = computed(() => Math.ceil(revisionsCount / PAGE_SIZE));

/** The `create` revision only ever lands on the last page, like `created` in the original */
const created = computed(() => page.value !== pagesCount.value);

function onPage(newPage: number) {
	page.value = newPage;
	loading.value = true;
	setTimeout(() => (loading.value = false), 400);
}
</script>

<template>
	<div class="revisions">
		<v-progress-linear v-if="loading" indeterminate />

		<div v-else-if="revisionsCount === 0" class="empty">
			<div class="content">Aún no hay revisiones</div>
		</div>

		<template v-else>
			<template v-for="group in revisionsByDate" :key="group.dateFormatted">
				<revisions-date-group :group="group" />
			</template>

			<template v-if="page == pagesCount && !created">
				<v-divider v-if="revisionsByDate.length > 0" />

				<div class="external">Creado externamente</div>
			</template>

			<v-pagination
				v-if="pagesCount > 1"
				:model-value="page"
				:length="pagesCount"
				:total-visible="3"
				@update:model-value="onPage"
			/>
		</template>
	</div>
</template>

<style lang="scss" scoped>
/* `.settings` of `app/src/modules/settings/routes/project/project.vue` */
.revisions {
	padding: var(--content-padding);
	padding-bottom: var(--content-padding-bottom);
}

.v-progress-linear {
	margin: 24px 0;
}

.v-divider {
	--v-divider-color: var(--theme--background-accent);

	margin-top: 24px;
	margin-bottom: 8px;

	&:first-of-type {
		margin-top: 0;
	}
}

.empty {
	margin-top: 16px;
	margin-bottom: 16px;
	margin-left: 2px;
	color: var(--theme--foreground-subdued);
	font-style: italic;
}

.external {
	margin-left: 18px;
	color: var(--theme--foreground-subdued);
	font-style: italic;
}

.v-pagination {
	justify-content: center;
	margin-top: 24px;
}
</style>
