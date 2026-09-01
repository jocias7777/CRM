<script setup lang="ts">
import { computed } from 'vue';
import { resolvePage } from '~/config/modules';

const route = useRoute();

const page = computed(() => resolvePage(route.path));

useHead({ title: computed(() => page.value?.title ?? 'No encontrado') });
</script>

<template>
	<module-page v-if="page" :key="page.path" :page="page" />

	<private-view v-else title="Página no encontrada">
		<template #navigation><span /></template>
	</private-view>
</template>
