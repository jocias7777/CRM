<script setup lang="ts">
import { computed, ref } from 'vue';
import { readableMimeType } from '~/utils/readable-mime-type';

/**
 * Content of `Contactos → Importar / Exportar → Importar CSV`.
 *
 * Port of the import half of `app/src/views/private/components/export-sidebar-detail.vue`
 * (Directus v11.4.1): the same `v-input clickable` file picker — preview box that turns into the
 * uppercase extension chip once a file is chosen, `attach_file` icon that becomes the `v-remove`
 * deselect — the same `Empezar Importación` button and the same progress bar of the upload.
 *
 * Directus posts the file to `/utils/import/:collection` and drives `uploading` / `importing` /
 * `progress` off the Axios upload events. There is no backend here, so `uploadFile` walks those
 * same three states and clears the input on success, exactly like the original does.
 */
const fileInput = ref<HTMLInputElement | null>(null);

const file = ref<File | null>(null);
const { uploading, progress, importing, uploadFile } = useUpload();

const fileExtension = computed(() => {
	if (file.value === null) return null;
	return readableMimeType(file.value.type, true);
});

function onChange(event: Event) {
	const files = (event.target as HTMLInputElement)?.files;

	if (files && files.length > 0) {
		file.value = files.item(0)!;
	}
}

function clearFileInput() {
	if (fileInput.value) fileInput.value.value = '';
	file.value = null;
}

function importData() {
	uploadFile(file.value!);
}

function useUpload() {
	const uploading = ref(false);
	const importing = ref(false);
	const progress = ref(0);

	return { uploading, progress, importing, uploadFile };

	async function uploadFile(_file: File) {
		uploading.value = true;
		importing.value = false;
		progress.value = 0;

		await new Promise<void>((resolve) => {
			const upload = setInterval(() => {
				const percentCompleted = Math.min(100, progress.value + 10);
				progress.value = percentCompleted;
				importing.value = percentCompleted === 100;

				if (percentCompleted === 100) {
					clearInterval(upload);
					setTimeout(resolve, 1200);
				}
			}, 110);
		});

		clearFileInput();

		uploading.value = false;
		importing.value = false;
		progress.value = 0;
	}
}
</script>

<template>
	<div class="import">
		<div class="fields">
			<div class="field full">
				<div v-if="uploading || importing" class="uploading">
					<div class="type-text">
						<span>{{ importing ? 'Importando Datos...' : 'Subiendo archivo...' }}</span>
						<span v-if="!importing">{{ progress }}%</span>
					</div>
					<v-progress-linear :indeterminate="importing" :value="progress" rounded />
				</div>
				<template v-else>
					<p class="type-label">Importar</p>
					<v-input clickable>
						<template #prepend>
							<div class="preview" :class="{ 'has-file': file }">
								<span v-if="fileExtension" class="extension">{{ fileExtension }}</span>
								<v-icon v-else name="folder_open" />
							</div>
						</template>
						<template #input>
							<input
								id="import-file"
								ref="fileInput"
								type="file"
								accept="text/csv, application/json"
								hidden
								@change="onChange"
							/>
							<label v-tooltip="file && file.name" for="import-file" class="import-file-label"></label>
							<span class="import-file-text" :class="{ 'no-file': !file }">
								{{ file ? file.name : 'CSV o JSON...' }}
							</span>
						</template>
						<template #append>
							<div class="item-actions">
								<v-remove v-if="file" deselect @action="clearFileInput" />

								<v-icon v-else name="attach_file" />
							</div>
						</template>
					</v-input>
				</template>
			</div>

			<div class="field full">
				<v-button small full-width :disabled="!file" :loading="uploading || importing" @click="importData">
					Empezar Importación
				</v-button>
			</div>
		</div>
	</div>
</template>

<style lang="scss" scoped>
@use 'mixins';

/*
 * This block lives inside the 280px right hand sidebar in the original (`export-sidebar-detail.vue`
 * / `basic-import-sidebar-detail.vue`); rendered as the page's main content it is capped the same
 * way `data-fields.vue` caps its own settings page, so the file picker doesn't stretch full width.
 */
.import {
	max-width: 380px;
	padding: var(--content-padding);
	padding-bottom: var(--content-padding-bottom);
}

.item-actions {
	@include mixins.list-interface-item-actions;
}

.fields {
	@include mixins.form-grid;

	--theme--form--row-gap: 24px;

	.v-divider {
		grid-column: 1 / span 2;
	}

	.type-label {
		font-size: 1rem;
	}
}

.uploading {
	--v-progress-linear-color: var(--white);
	--v-progress-linear-background-color: rgb(255 255 255 / 0.25);

	display: flex;
	flex-direction: column;
	justify-content: center;
	height: var(--theme--form--field--input--height);
	padding: var(--theme--form--field--input--padding);
	padding-top: 0;
	padding-bottom: 0;
	color: var(--white);
	background-color: var(--theme--primary);
	border: var(--theme--border-width) solid var(--theme--primary);
	border-radius: var(--theme--border-radius);

	.type-text {
		display: flex;
		justify-content: space-between;
		margin-bottom: 4px;
		color: var(--white);
	}

	.v-progress-linear {
		margin-bottom: 4px;
	}
}

.preview {
	--v-icon-color: var(--theme--foreground-subdued);

	display: flex;
	align-items: center;
	justify-content: center;
	width: 40px;
	height: 40px;
	margin-left: -8px;
	overflow: hidden;
	background-color: var(--theme--background-normal);
	border-radius: var(--theme--border-radius);

	&.has-file {
		background-color: var(--theme--primary-background);
	}
}

.extension {
	color: var(--theme--primary);
	font-weight: 600;
	font-size: 11px;
	text-transform: uppercase;
}

.import-file-label {
	position: absolute;
	top: 0;
	left: 0;
	display: block;
	width: 100%;
	height: 100%;
	cursor: pointer;
	opacity: 0;
	appearance: none;
}

.import-file-text {
	flex-grow: 1;
	overflow: hidden;
	line-height: normal;
	white-space: nowrap;
	text-overflow: ellipsis;

	&.no-file {
		color: var(--theme--foreground-subdued);
	}
}

:deep(.v-button) .button:disabled {
	--v-button-background-color-disabled: var(--theme--background-accent);
}
</style>
