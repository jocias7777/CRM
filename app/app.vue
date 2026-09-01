<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core';
import { computed } from 'vue';
import { PROJECT } from '~/constants';
import { rulesToCssString } from '~/utils/rules-to-css-vars';
import { themeDark } from '~/utils/theme-dark';
import { themeLight } from '~/utils/theme-light';

/**
 * Port of `app/src/app.vue` (Directus v11.4.1) — the theme provider writes the `--theme--*` custom
 * properties, and `--project-color` carries the brand color the rest of the theme derives from.
 */
const darkMode = useLocalStorage('crm-dark-mode', false);

const themeCss = computed(() => rulesToCssString(darkMode.value ? themeDark.rules : themeLight.rules));

const brandStyleCss = `:root { --project-color: ${PROJECT.project_color} }`;

useHead({
	style: [{ id: 'theme', textContent: themeCss }, { textContent: brandStyleCss }],
	htmlAttrs: { lang: 'es', dir: 'ltr' },
	bodyAttrs: computed(() => ({ class: darkMode.value ? 'dark' : 'light' })),
});
</script>

<template>
	<div id="crm">
		<NuxtPage />
	</div>
</template>

<style lang="scss" scoped>
#crm {
	height: 100%;
}
</style>
