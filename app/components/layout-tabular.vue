<script setup lang="ts">
import { useElementSize } from '@vueuse/core';
import { computed, inject, ref, watch, type Ref } from 'vue';
import type { PageTable, TableColumn } from '~/config/types';
import type { Header, Item, Sort } from './v-table/types';

/**
 * Port of `app/src/layouts/tabular/tabular.vue` (Directus v11.4.1): the `v-table` with its sticky
 * header, selection column and the footer with pagination and page size. Sorting and paging run
 * over the mock rows instead of the API.
 *
 * Directus lets the table scroll horizontally; here the columns are laid out with `fr` tracks so the
 * table always fits the content area, and the browser reflows them on its own while the sidebar or
 * the navigation animates — no JavaScript runs per frame.
 */
const { table } = defineProps<{ table: PageTable }>();

const MIN_COLUMN_WIDTH = 96;
const SELECT_COLUMN_WIDTH = 36;
const SPACER_COLUMN_WIDTH = 24;

const selection = ref<(string | number)[]>([]);
const sort = ref<Sort>({ by: table.columns[0]?.value ?? null, desc: false });
const page = ref(1);
const limit = ref(25);

const mainElement = inject<Ref<Element | undefined>>('main-element');
const { width: mainWidth } = useElementSize(mainElement!);

const contentPadding = computed(() => (mainWidth.value > 600 ? 32 : 12));

const available = computed(() =>
	Math.max(
		0,
		Math.round(mainWidth.value - contentPadding.value * 2 - SELECT_COLUMN_WIDTH - SPACER_COLUMN_WIDTH),
	),
);

/** The narrowest a column may get before it is dropped instead of squeezed. */
const minWidth = (column: TableColumn) =>
	column.minWidth ?? Math.max(MIN_COLUMN_WIDTH, Math.round((column.width ?? 160) * 0.6));

const byPriority = [...table.columns].sort((a, b) => (a.priority ?? 99) - (b.priority ?? 99));

/**
 * How many columns still fit. This is a number on purpose: while the sidebar animates the observed
 * width changes on every frame but this stays put, so nothing downstream recomputes.
 */
const visibleCount = computed(() => {
	if (!available.value) return table.columns.length;

	let kept = byPriority.length;

	while (kept > 1 && byPriority.slice(0, kept).reduce((sum, column) => sum + minWidth(column), 0) > available.value) {
		kept -= 1;
	}

	return kept;
});

const visibleColumns = computed(() => {
	const keep = new Set(byPriority.slice(0, visibleCount.value).map((column) => column.value));
	return table.columns.filter((column) => keep.has(column.value));
});

/** Widths the user set by dragging a column edge; everything else stays fluid. */
const resized = ref<Record<string, number>>({});

const headers = computed<Header[]>(() =>
	visibleColumns.value.map((column) => ({
		text: column.text,
		value: column.value,
		align: column.align ?? 'left',
		sortable: column.sortable ?? true,
		width: resized.value[column.value] ?? null,
		description: column.description ?? null,
	})),
);

/** Replaces the pixel grid `v-table` builds with weighted tracks that follow the container. */
const gridTemplate = computed(() => {
	const tracks = visibleColumns.value.map((column) => {
		const fixed = resized.value[column.value];
		if (fixed) return `${fixed}px`;
		return `minmax(${minWidth(column)}px, ${column.width ?? 160}fr)`;
	});

	return `${SELECT_COLUMN_WIDTH}px ${tracks.join(' ')} ${SPACER_COLUMN_WIDTH}px`;
});

// Keep the sort on a column that is still on screen
watch(visibleColumns, (columns) => {
	if (sort.value.by && !columns.some((column) => column.value === sort.value.by)) {
		sort.value = { by: columns[0]?.value ?? null, desc: false };
	}
});

const sorted = computed<Item[]>(() => {
	const rows = [...table.rows];
	const by = sort.value.by;

	if (!by) return rows;

	return rows.sort((a, b) => {
		const left = a[by];
		const right = b[by];

		const result =
			typeof left === 'number' && typeof right === 'number'
				? left - right
				: String(left).localeCompare(String(right), 'es');

		return sort.value.desc ? -result : result;
	});
});

const totalPages = computed(() => Math.max(1, Math.ceil(sorted.value.length / limit.value)));

const items = computed(() => sorted.value.slice((page.value - 1) * limit.value, page.value * limit.value));

const pageSizes = ['10', '15', '25', '50', '100'];

/**
 * `display-labels` colours its chips by setting the two chip variables inline; these map the mock
 * `*_kind` of a row onto the theme tokens, so they follow the project colour.
 */
const CHIP_COLORS: Record<string, { color: string; background: string }> = {
	success: { color: 'var(--theme--success)', background: 'var(--theme--success-background)' },
	warning: { color: 'var(--theme--warning)', background: 'var(--theme--warning-background)' },
	danger: { color: 'var(--theme--danger)', background: 'var(--theme--danger-background)' },
	info: { color: 'var(--theme--primary)', background: 'var(--theme--primary-background)' },
	blue: { color: 'var(--blue-125)', background: 'var(--blue-10)' },
	neutral: { color: 'var(--theme--foreground-subdued)', background: 'var(--theme--background-normal)' },
};

const chipStyle = (row: Item, key: string) => {
	const kind = CHIP_COLORS[row[`${key}_kind`] as string] ?? CHIP_COLORS.neutral!;
	return { '--v-chip-color': kind.color, '--v-chip-background-color': kind.background };
};

const display = (value: string) => table.columns.find((column) => column.value === value)?.display ?? 'text';

const formatValue = (row: Item, key: string) => {
	const raw = row[key];

	if (raw === null || raw === undefined) return '';

	if (display(key) === 'currency') {
		return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 }).format(
			Number(raw),
		);
	}

	if (display(key) === 'number') return new Intl.NumberFormat('es-MX').format(Number(raw));

	return String(raw);
};

/** Keeps a manual column resize (the drag handle of `table-header`) in state. */
function onHeadersUpdate(updated: Partial<Header>[]) {
	const next = { ...resized.value };

	updated.forEach((header, index) => {
		const column = visibleColumns.value[index];
		if (column && typeof header.width === 'number') next[column.value] = header.width;
	});

	resized.value = next;
}

function toPage(newPage: number) {
	page.value = newPage;
	selection.value = [];
}
</script>

<template>
	<div class="layout-tabular">
		<v-table
			v-model="selection"
			class="table"
			fixed-header
			show-select="multiple"
			show-resize
			must-sort
			selection-use-keys
			item-key="id"
			:headers="headers"
			:items="items"
			:sort="sort"
			:row-height="48"
			@update:sort="sort = $event ?? { by: null, desc: false }"
			@update:headers="onHeadersUpdate"
		>
			<template v-for="column in visibleColumns" :key="column.value" #[`item.${column.value}`]="{ item }">
				<v-chip v-if="column.display === 'chip'" :style="chipStyle(item, column.value)" small disabled label>
					{{ item[column.value] }}
				</v-chip>

				<span v-else class="cell-value" :class="column.display">{{ formatValue(item, column.value) }}</span>
			</template>

			<template #footer>
				<div class="footer">
					<div class="pagination">
						<v-pagination
							v-if="totalPages > 1"
							:length="totalPages"
							:total-visible="7"
							show-first-last
							:model-value="page"
							@update:model-value="toPage"
						/>
					</div>

					<div class="per-page">
						<span>Por Página</span>
						<v-select
							:model-value="`${limit}`"
							:items="pageSizes"
							inline
							@update:model-value="((limit = +$event), (page = 1))"
						/>
					</div>
				</div>
			</template>
		</v-table>
	</div>
</template>

<style lang="scss" scoped>
.layout-tabular {
	display: contents;
	margin: var(--content-padding);
	margin-bottom: var(--content-padding-bottom);
}

.v-table {
	--v-table-sticky-offset-top: var(--layout-offset-top);

	display: contents;

	/* Weighted tracks instead of the fixed pixel grid, so the browser reflows the table on its own */
	& :deep(table thead),
	& :deep(table tbody) {
		--grid-columns: v-bind(gridTemplate);
	}

	& > :deep(table) {
		min-width: calc(100% - var(--content-padding)) !important;
		margin-left: var(--content-padding);

		tr {
			margin-right: var(--content-padding);
		}
	}
}

.cell-value {
	overflow: hidden;
	white-space: nowrap;
	text-overflow: ellipsis;

	&.currency,
	&.number {
		font-feature-settings: 'tnum';
	}
}

.footer {
	position: sticky;
	left: 0;
	display: flex;
	align-items: center;
	justify-content: space-between;
	width: 100%;
	padding: 32px var(--content-padding);

	.pagination {
		display: inline-block;
	}

	.per-page {
		display: flex;
		align-items: center;
		justify-content: flex-end;
		width: 240px;
		color: var(--theme--foreground-subdued);

		span {
			width: auto;
			margin-right: 4px;
		}

		.v-select {
			color: var(--theme--foreground);
		}
	}
}
</style>
