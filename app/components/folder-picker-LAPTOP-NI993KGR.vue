<script setup lang="ts">
import { ref } from 'vue';
import { FILE_FOLDERS } from '~/constants/contactos';

/**
 * Port of `app/src/views/private/components/folder-picker.vue` (Directus v11.4.1). The original
 * fetches `/folders` and nests them with `use-folders`; here the tree is the mock one of
 * `app/constants/contactos.ts`, so the `v-skeleton-loader` of the loading state is dropped.
 */
const modelValue = defineModel<string | null>({ default: null });

const openFolders = ref<string[]>(['root']);

const tree = FILE_FOLDERS;
</script>

<template>
	<div class="folder-picker">
		<v-list>
			<v-item-group v-model="openFolders" scope="folder-picker" multiple>
				<v-list-group
					clickable
					:active="modelValue === null"
					scope="folder-picker"
					value="root"
					@click="modelValue = null"
				>
					<template #activator>
						<v-list-item-icon>
							<v-icon name="folder_special" />
						</v-list-item-icon>
						<v-list-item-content>Biblioteca de Archivos</v-list-item-content>
					</template>

					<folder-picker-list-item
						v-for="folder in tree"
						:key="folder.id"
						:folder="folder"
						:current-folder="modelValue"
						:click-handler="(id: string) => (modelValue = id)"
					/>
				</v-list-group>
			</v-item-group>
		</v-list>
	</div>
</template>

<style lang="scss" scoped>
/*

	Available Variables:

		--folder-picker-background-color  [var(--theme--background-normal)]
		--folder-picker-color             [var(--theme--background-accent)]

*/

.folder-picker {
	--v-list-item-background-color-hover: var(--folder-picker-color, var(--theme--background-accent));
	--v-list-item-background-color-active: var(--folder-picker-color, var(--theme--background-accent));

	padding: 12px;
	background-color: var(--folder-picker-background-color, var(--theme--background-normal));
	border-radius: var(--theme--border-radius);
	max-height: calc(var(--input-height-tall) * 2);
	overflow: auto;
}
</style>
