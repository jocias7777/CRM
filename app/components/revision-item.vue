<script setup lang="ts">
import { computed } from 'vue';
import type { Revision } from '~/constants/contactos';

/**
 * Port of `app/src/views/private/components/revision-item.vue` (Directus v11.4.1). The `user`
 * name is already resolved in the mock revision, so the `user-popover` of the original — which
 * fetches the user through the API — is rendered as the plain span it wraps.
 */
const props = defineProps<{
	revision: Revision;
	last?: boolean;
}>();

defineEmits<{
	(e: 'click'): void;
}>();

const headerMessage = computed(() => {
	switch (props.revision.action) {
		case 'create':
			return 'Creado';
		case 'update':
			return props.revision.fieldCount === 1 ? '1 Campo Actualizado' : `${props.revision.fieldCount} Campos Actualizados`;
		case 'delete':
			return 'Borrado';
		case 'revert':
			return 'Revertido';
		default:
			return 'Revisión';
	}
});
</script>

<template>
	<div class="revision-item" :class="{ last }" @click="$emit('click')">
		<div class="header">
			<span class="dot" :class="revision.action" />
			{{ headerMessage }}
		</div>
		<div class="content">
			<span class="time">{{ revision.time }}</span>
			–
			<span v-if="revision.user" class="user">
				<span>{{ revision.user }}</span>
			</span>

			<span v-else>Usuario Privado</span>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.revision-item {
	position: relative;
	margin-bottom: 12px;
	margin-left: 16px;

	.header {
		position: relative;
		z-index: 2;
		font-weight: 600;

		.dot {
			position: absolute;
			top: 6px;
			left: -18px;
			z-index: 2;
			width: 12px;
			height: 12px;
			background-color: var(--theme--warning);
			border: var(--theme--border-width) solid var(--theme--background-normal);
			border-radius: 8px;

			&.create {
				background-color: var(--theme--primary);
			}

			&.update {
				background-color: var(--theme--primary);
			}

			&.version_save {
				background-color: var(--theme--primary);
			}

			&.delete {
				background-color: var(--theme--danger);
			}
		}
	}

	&:not(.last)::after {
		position: absolute;
		top: 12px;
		left: -13px;
		z-index: 1;
		width: 2px;
		height: calc(100% + 12px);
		background-color: var(--theme--background-accent);
		content: '';
	}

	&::before {
		position: absolute;
		top: -4px;
		left: -24px;
		z-index: 1;
		width: calc(100% + 32px);
		height: calc(100% + 10px);
		background-color: var(--theme--background-accent);
		border-radius: var(--theme--border-radius);
		opacity: 0;
		transition: opacity var(--fast) var(--transition);
		content: '';
		pointer-events: none;
	}

	&:hover {
		cursor: pointer;

		.header {
			.dot {
				border-color: var(--theme--background-accent);
			}
		}

		&::before {
			opacity: 1;
		}
	}

	& + & {
		margin-top: 12px;
	}
}

.content {
	position: relative;
	z-index: 2;
	color: var(--theme--foreground-subdued);
	line-height: 16px;

	.time {
		text-transform: lowercase;
		font-feature-settings: 'tnum';
	}

	.user {
		span {
			margin: -6px;
			padding: 6px;
		}

		&:hover {
			color: var(--theme--foreground);
		}
	}
}
</style>
