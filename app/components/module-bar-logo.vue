<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { PROJECT } from '~/constants';

/**
 * Port of `app/src/views/private/components/module-bar-logo.vue` (Directus v11.4.1). The request
 * queue of the original is mocked: the logo spins while a navigation is in flight.
 */
const route = useRoute();

const showLoader = ref(false);

watch(
	() => route.fullPath,
	() => {
		showLoader.value = true;
	},
);

const customLogoPath = computed(() => PROJECT.project_logo);

const url = computed(() => PROJECT.project_url);

const urlTooltip = computed(() => (PROJECT.project_url ? 'Ver Proyecto' : false));

function stopSpinnerIfQueueIsEmpty() {
	showLoader.value = false;
}
</script>

<template>
	<component
		:is="url ? 'a' : 'div'"
		v-tooltip.right="urlTooltip"
		:href="url"
		:target="url ? '_blank' : undefined"
		:rel="url ? 'noopener noreferrer' : undefined"
		class="module-bar-logo"
		:class="{ loading: showLoader }"
	>
		<img v-if="customLogoPath" class="custom-logo" :src="customLogoPath" alt="Project Logo" />
		<div v-else class="logo" :class="{ running: showLoader }" @animationiteration="stopSpinnerIfQueueIsEmpty" />
	</component>
</template>

<style lang="scss" scoped>
.module-bar-logo {
	--v-progress-linear-height: 2px;
	--v-progress-linear-color: var(--white);
	--v-progress-linear-background-color: rgb(255 255 255 / 0.5);

	position: relative;
	display: flex;
	align-items: center;
	justify-content: center;
	width: 60px;
	height: 60px;
	padding: 12px;
	background-color: var(--project-color);

	.v-progress-linear {
		position: absolute;
		right: 10px;
		bottom: 5px;
		left: 10px;
		width: 40px;
	}

	.custom-logo {
		display: block;
		width: 40px;
		height: 40px;
		object-fit: contain;
	}

	.logo {
		position: absolute;
		top: 18px;
		left: 10px;
		width: 40px;
		height: 32px;
		margin: 0 auto;
		background-image: url('../assets/sprite.svg');
		background-position: 0% 0%;
		background-size: 600px 32px;
	}

	.running {
		animation: 560ms run steps(14) infinite;
	}
}

.fade-enter-active {
	transition: opacity var(--slow) var(--transition);
}

.fade-leave-active {
	transition: opacity var(--medium) var(--transition);
}

.fade-enter-from,
.fade-leave-to {
	opacity: 0;
}

@keyframes run {
	100% {
		background-position: 100%;
	}
}
</style>
