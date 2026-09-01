<script setup lang="ts">
import { ref } from 'vue';
import type { RevisionsByDate } from '~/constants/contactos';

/** Port of `app/src/views/private/components/revisions-date-group.vue` (Directus v11.4.1). */
defineProps<{ group: RevisionsByDate }>();
defineEmits(['click']);

const expand = ref(true);
</script>

<template>
	<v-detail v-model="expand" :label="group.dateFormatted" class="revisions-date-group">
		<div v-show="expand" class="scroll-container">
			<revision-item
				v-for="(item, index) in group.revisions"
				:key="item.id"
				:revision="item"
				:last="index === group.revisions.length - 1"
				@click="$emit('click', item.id)"
			/>
		</div>
	</v-detail>
</template>
