<script setup lang="ts">
/**
 * Port of `app/src/views/private/components/notifications-preview.vue` (Directus v11.4.1). The
 * notification list itself comes from the API, so the expanded panel only keeps the "show all"
 * link of the original.
 */
defineProps<{
	sidebarOpen?: boolean;
	modelValue?: boolean;
}>();

defineEmits<{
	(e: 'update:modelValue', value: boolean): void;
}>();
</script>

<template>
	<div class="notifications-preview">
		<transition-expand tag="div">
			<div v-if="modelValue" class="inline">
				<div class="padding-box">
					<nuxt-link class="link" to="/inicio/actividad"> Mostrar Toda La Actividad </nuxt-link>
					<div class="transition" />
				</div>
			</div>
		</transition-expand>

		<sidebar-button
			v-tooltip.left="!sidebarOpen && 'Registro de actividad'"
			:active="modelValue"
			class="toggle"
			icon="pending_actions"
			@click="$emit('update:modelValue', !modelValue)"
		>
			Registro de actividad
		</sidebar-button>
	</div>
</template>

<style lang="scss" scoped>
.notifications-preview {
	position: relative;
}

.link {
	display: block;
	color: var(--theme--foreground-subdued);
	text-align: center;
	text-decoration: none;

	&:hover {
		color: var(--theme--foreground);
	}

	&.has-items {
		margin-bottom: 12px;
	}
}

.transition {
	position: relative;
	width: 100%;
}

.sidebar-button {
	color: var(--theme--sidebar--section--toggle--foreground);
	background-color: var(--theme--sidebar--section--toggle--background);
	--v-icon-color: var(--theme--sidebar--section--toggle--icon--foreground);
}

.inline {
	position: absolute;
	right: 0;
	bottom: 100%;
	width: 100%;
	background-color: var(--theme--background-normal);
	box-shadow: 0px -4px 12px rgb(38 50 56 / 0.1);

	.padding-box {
		position: relative;
		width: 100%;
		padding: 12px;
	}
}

.notification-enter-active,
.notification-leave-active {
	transition: all var(--slow) var(--transition);
}

.notification-leave-active {
	position: absolute;
}

.notification-move {
	transition: all 500ms var(--transition);
}

.notification-enter-from,
.notification-leave-to {
	opacity: 0;
}
</style>
