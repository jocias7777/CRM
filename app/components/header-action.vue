<script setup lang="ts">
import { ref } from 'vue';
import { useSidebarStore } from '~/composables/use-sidebar-detail';
import type { HeaderAction } from '~/config/types';

/**
 * One header bar action. The markup is the one Directus v11.4.1 uses for the buttons of
 * `app/src/modules/content/routes/collection.vue`: a `v-button rounded icon secondary` that, for
 * destructive actions, opens the confirm `v-card` inside a `v-dialog`.
 */
const { action, sectionTitle } = defineProps<{ action: HeaderAction; sectionTitle?: string }>();

const sidebar = useSidebarStore();

const dialogActive = ref(false);
const loading = ref(false);
const pressed = ref(action.active ?? false);

const opensDialog = action.behaviour === 'dialog' || action.behaviour === undefined;

/**
 * Directus keeps the header buttons neutral (`secondary`) and only tints them on hover, the way
 * `.action-delete` does in `app/src/modules/content/routes/collection.vue`.
 */
const kindClass = action.kind && action.kind !== 'normal' ? `action-${action.kind}` : undefined;

function onClick() {
	if (action.behaviour === 'toggle') {
		pressed.value = !pressed.value;
		return;
	}

	if (action.behaviour === 'loading') {
		loading.value = true;
		setTimeout(() => (loading.value = false), 900);
		return;
	}

	if (action.behaviour === 'sidebar') sidebar.open(sectionTitle);
}
</script>

<template>
	<v-dialog v-if="opensDialog" v-model="dialogActive" @esc="dialogActive = false">
		<template #activator="{ on }">
			<v-button
				v-tooltip.bottom="action.tooltip"
				rounded
				icon
				secondary
				:class="kindClass"
				:disabled="action.disabled"
				@click="on"
			>
				<v-icon :name="action.icon!" :filled="action.iconFilled" />
			</v-button>
		</template>

		<v-card>
			<v-card-title>{{ action.dialogTitle ?? action.tooltip }}</v-card-title>
			<v-card-text v-if="action.dialogText">{{ action.dialogText }}</v-card-text>

			<v-card-actions>
				<v-button secondary @click="dialogActive = false"> Cancelar </v-button>
				<v-button :kind="action.kind" @click="dialogActive = false">
					{{ action.confirmLabel ?? action.tooltip }}
				</v-button>
			</v-card-actions>
		</v-card>
	</v-dialog>

	<v-button
		v-else
		v-tooltip.bottom="action.tooltip"
		rounded
		icon
		secondary
		:class="kindClass"
		:active="pressed"
		:loading="loading"
		:disabled="action.disabled"
		@click="onClick"
	>
		<v-icon :name="action.icon!" :filled="action.iconFilled" />
	</v-button>
</template>

<style scoped>
.action-danger {
	--v-button-background-color-hover: var(--theme--danger) !important;
	--v-button-color-hover: var(--white) !important;
}

.action-warning {
	--v-button-background-color-hover: var(--theme--warning) !important;
	--v-button-color-hover: var(--white) !important;
}

.action-success {
	--v-button-background-color-hover: var(--theme--success) !important;
	--v-button-color-hover: var(--white) !important;
}

.action-info {
	--v-button-background-color-hover: var(--theme--primary) !important;
	--v-button-color-hover: var(--white) !important;
}
</style>
