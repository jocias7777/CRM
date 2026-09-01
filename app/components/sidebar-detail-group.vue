<script setup lang="ts">
import { nextTick, ref, watch } from 'vue';
import { openDetail } from '~/composables/use-sidebar-detail';

const props = defineProps<{
	sidebarOpen?: boolean;
}>();

const mandatory = ref(false);

watch(
	() => props.sidebarOpen,
	async (newOpenState) => {
		if (newOpenState === false) {
			// Force close the module once the sidebar closes
			openDetail.value = [];
		} else {
			// Ensures the first item in the sidebar is automatically opened whenever the sidebar opens
			mandatory.value = true;
			await nextTick();

			// Still allow the user to manually close it afterwards
			mandatory.value = false;
		}
	},
);
</script>

<template>
	<v-item-group v-model="openDetail" class="sidebar-detail-group" scope="sidebar-detail" :mandatory="mandatory">
		<slot />
	</v-item-group>
</template>

<style lang="scss" scoped>
.sidebar-detail-group {
	display: contents;
}
</style>
