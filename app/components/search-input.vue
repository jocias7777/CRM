<script setup lang="ts">
import { useElementSize } from '@vueuse/core';
import { computed, inject, onMounted, ref, watch, type Ref } from 'vue';
import type { FilterField, FilterRule } from './search-filter.vue';

/**
 * Port of `app/src/views/private/components/search-input.vue` (Directus v11.4.1). The only change is
 * the filter interface: Directus mounts `interface-system-filter` (schema driven), here it is
 * `search-filter` over the mock fields of the module.
 */
const props = withDefaults(
	defineProps<{
		modelValue: string | null;
		showFilter?: boolean;
		fields?: FilterField[];
		autofocus?: boolean;
		placeholder?: string;
	}>(),
	{
		showFilter: true,
		fields: () => [],
	},
);

const emit = defineEmits<{
	(e: 'update:modelValue', value: string | null): void;
}>();

const filter = ref<FilterRule[]>([]);

const input = ref<HTMLInputElement | null>(null);

const active = ref(props.autofocus);
const filterActive = ref(false);
const filterBorder = ref(false);

const mainElement = inject<Ref<Element | undefined>>('main-element');
const filterElement = ref<HTMLElement>();
const { width: mainElementWidth } = useElementSize(mainElement!);
const { width: filterElementWidth } = useElementSize(filterElement);

watch(
	[mainElementWidth, filterElementWidth],
	() => {
		if (!filterElement.value) return;

		const headerElement = mainElement?.value?.firstElementChild;

		if (!headerElement) return;

		const searchElement = filterElement.value.parentElement!;
		const minWidth = searchElement.offsetWidth - 4;

		const maxWidth =
			searchElement.getBoundingClientRect().right -
			(headerElement.getBoundingClientRect().left +
				Number(window.getComputedStyle(headerElement).paddingLeft.replace('px', '')));

		filterElement.value.style.maxWidth = maxWidth > minWidth ? `${String(maxWidth)}px` : '0px';
	},
	{ immediate: true },
);

const activeFilterCount = computed(() => filter.value.length);

onMounted(() => {
	if (active.value) input.value?.focus();
});

function onClickOutside(event: { path?: HTMLElement[]; composedPath?: () => HTMLElement[] }) {
	const path = event.path || event.composedPath!();
	if (path.some((element) => element?.classList?.contains('v-menu-content'))) return false;
	return true;
}

function activate() {
	if (!active.value) input.value?.focus();
	active.value = true;
}

function toggleFilter() {
	filterActive.value = !filterActive.value;
	active.value = true;
	if (!filterActive.value) input.value?.focus();
}

function clear() {
	emit('update:modelValue', null);
	if (active.value) input.value?.focus();
}

function disable() {
	active.value = false;
	filterActive.value = false;
	input.value?.blur();
}

function emitValue() {
	if (!input.value) return;
	const value = input.value.value.trim();
	emit('update:modelValue', value || null);
}
</script>

<template>
	<v-badge bottom right class="search-badge" :value="activeFilterCount" :disabled="!activeFilterCount || filterActive">
		<div
			v-click-outside="{
				handler: disable,
				middleware: onClickOutside,
				disabled: !active,
			}"
			class="search-input"
			:class="{
				active,
				'filter-active': filterActive,
				'has-content': !!modelValue,
				'filter-border': filterBorder,
				'show-filter': showFilter,
			}"
			role="search"
			@click="activate"
		>
			<v-icon
				v-tooltip.bottom="!active ? 'Buscar' : undefined"
				name="search"
				class="icon-search"
				:clickable="!active"
				@click="input?.focus()"
			/>
			<input
				ref="input"
				:value="modelValue"
				:placeholder="placeholder ?? 'Buscar Elementos...'"
				type="search"
				spellcheck="false"
				autocapitalize="off"
				autocorrect="off"
				autocomplete="off"
				:tabindex="!active && !modelValue ? -1 : undefined"
				@input="emitValue"
				@paste="emitValue"
				@keydown.esc="disable"
			/>
			<div class="spacer" />
			<v-icon
				v-if="modelValue"
				v-tooltip.bottom="'Limpiar Valor'"
				clickable
				class="icon-clear"
				name="close"
				@click.stop="clear"
			/>
			<template v-if="showFilter">
				<v-icon
					v-tooltip.bottom="'Filtro'"
					clickable
					class="icon-filter"
					name="filter_list"
					@click.stop="toggleFilter"
				/>

				<transition-expand @before-enter="filterBorder = true" @after-leave="filterBorder = false">
					<div v-show="filterActive" ref="filterElement" class="filter" :class="{ active }">
						<search-filter v-model="filter" class="filter-input" inline :fields="fields" />
					</div>
				</transition-expand>
			</template>
		</div>
	</v-badge>
</template>

<style lang="scss" scoped>
.search-badge {
	--v-badge-background-color: var(--theme--primary);
	--v-badge-offset-y: 8px;
	--v-badge-offset-x: 8px;
}

.search-input {
	display: flex;
	align-items: center;
	width: 42px;
	min-height: 42px;
	max-width: 100%;
	box-sizing: content-box;
	overflow: hidden;
	border: var(--theme--border-width) solid var(--theme--form--field--input--border-color);
	border-radius: calc((42px + var(--theme--border-width) * 2) / 2);
	transition:
		width var(--slow) var(--transition),
		border-bottom-left-radius var(--fast) var(--transition),
		border-bottom-right-radius var(--fast) var(--transition);

	&.show-filter {
		width: 69px;
	}

	input {
		width: 0;
		height: 100%;
		margin: 0;
		padding: 0;
		overflow: hidden;
		color: var(--theme--foreground);
		text-overflow: ellipsis;
		background-color: var(--theme--form--field--input--background);
		border: none;
		border-radius: 0;
		flex-grow: 1;
		opacity: 0;

		&::placeholder {
			color: var(--theme--foreground-subdued);
		}
	}

	.spacer {
		width: 8px;
	}

	.icon-clear {
		--v-icon-color: var(--theme--foreground-subdued);
		--v-icon-color-hover: var(--theme--danger);

		min-width: auto;
		overflow: hidden;
	}

	.icon-search,
	.icon-filter {
		--v-icon-color-hover: var(--theme--primary);
	}

	.icon-search {
		margin: 0 4px 0 9px; // visually center in closed filter
	}

	.icon-filter {
		margin-right: 8px;
	}

	&:focus-within,
	&:hover {
		border-color: var(--theme--form--field--input--border-color-hover);
	}

	&.has-content {
		width: 200px;

		.icon-clear {
			margin-right: 8px;
		}

		input {
			opacity: 1;
		}

		&.show-filter {
			.icon-clear {
				margin-right: 0;
			}
		}
	}

	&.active {
		width: 300px;
		border-color: var(--theme--form--field--input--border-color-focus);

		input {
			opacity: 1;
		}
	}

	&.filter-active {
		width: 200px;

		.icon-filter {
			--v-icon-color: var(--theme--primary);
		}

		@media (min-width: 600px) {
			width: 250px;
		}

		@media (min-width: 960px) {
			width: 300px;
		}

		@media (min-width: 1260px) {
			width: 420px; /* blaze it */
		}
	}

	&.filter-border {
		padding-bottom: var(--theme--border-width);
		border-bottom: none;
		border-bottom-right-radius: 0;
		border-bottom-left-radius: 0;
		transition:
			border-bottom-left-radius 0,
			border-bottom-right-radius 0;

		&::after {
			position: absolute;
			right: var(--theme--border-width);
			bottom: calc(-1 * var(--theme--border-width));
			left: var(--theme--border-width);
			width: auto;
			height: var(--theme--border-width);
			background-color: var(--theme--border-color-subdued);
			content: '';
			pointer-events: none;
		}
	}
}

.filter {
	position: absolute;
	top: 100%;
	right: 0;
	width: auto;
	min-width: 100%;
	padding: 0;
	background-color: var(--theme--background-subdued);
	border: var(--theme--border-width) solid var(--theme--form--field--input--border-color);
	border-top-right-radius: 0;
	border-bottom-right-radius: 22px;
	border-bottom-left-radius: 22px;

	&.active {
		border-color: var(--theme--form--field--input--border-color-focus);
	}

	.filter-input {
		/* Use margin instead of padding to make sure transition expand takes it into account */
		margin: 10px 8px;
	}
}
</style>
