<script setup lang="ts">
import { computed } from 'vue';

/**
 * The inline filter of the header search. Directus renders `interface-system-filter` here, which
 * builds its field list from the collection schema; this is the same UI (rules with field,
 * comparator and value, plus the "Agregar Filtro" menu) over the mock fields of the module. Markup
 * and styles come from `app/src/interfaces/_system/system-filter/{system-filter,nodes}.vue`.
 */
export interface FilterField {
	text: string;
	value: string;
}

export interface FilterRule {
	field: string;
	operator: string;
	value: string;
}

const { fields } = defineProps<{ fields: FilterField[]; inline?: boolean }>();

const rules = defineModel<FilterRule[]>({ default: () => [] });

/** `operators.*` from `app/src/lang/translations/es-419.yaml` */
const OPERATORS = [
	{ text: 'Contiene', value: 'contains' },
	{ text: 'No contiene', value: 'ncontains' },
	{ text: 'Igual a', value: 'eq' },
	{ text: 'Distinto de', value: 'neq' },
	{ text: 'Comienza con', value: 'starts_with' },
	{ text: 'Termina con', value: 'ends_with' },
	{ text: 'Es nulo', value: 'null' },
	{ text: 'No es nulo', value: 'nnull' },
];

const empty = computed(() => rules.value.length === 0);

const fieldText = (value: string) => fields.find((field) => field.value === value)?.text ?? value;

function addRule(field: string) {
	rules.value = [...rules.value, { field, operator: 'contains', value: '' }];
}

function removeRule(index: number) {
	rules.value = rules.value.filter((_, position) => position !== index);
}
</script>

<template>
	<div class="system-filter" :class="{ inline, empty }">
		<v-list mandatory>
			<ul class="group">
				<li v-for="(rule, index) in rules" :key="index" class="row">
					<div class="node field">
						<div class="header inline">
							<v-icon name="drag_indicator" class="drag-handle" small />

							<v-menu placement="bottom-start" show-arrow>
								<template #activator="{ toggle }">
									<button class="name" @click="toggle">
										<span>{{ fieldText(rule.field) }}</span>
									</button>
								</template>

								<v-list :mandatory="false">
									<v-list-item v-for="field in fields" :key="field.value" clickable @click="rule.field = field.value">
										<v-list-item-content><v-text-overflow :text="field.text" /></v-list-item-content>
									</v-list-item>
								</v-list>
							</v-menu>

							<v-select
								v-model="rule.operator"
								inline
								class="comparator"
								placement="bottom-start"
								:items="OPERATORS"
							/>

							<input v-model="rule.value" class="value-input" placeholder="Añadir valor" />

							<span class="delete">
								<v-icon v-tooltip="'Eliminar'" name="close" small clickable @click="removeRule(index)" />
							</span>
						</div>
					</div>
				</li>
			</ul>
		</v-list>

		<div class="buttons">
			<v-menu placement="bottom-start" show-arrow>
				<template #activator="{ toggle, active }">
					<button class="add-filter" :class="{ active }" @click="toggle">
						<v-icon name="add" class="add" small />
						<span>Agregar Filtro</span>
						<v-icon name="expand_more" class="expand_more" />
					</button>
				</template>

				<v-list :mandatory="false">
					<v-list-item v-for="field in fields" :key="field.value" clickable @click="addRule(field.value)">
						<v-list-item-content><v-text-overflow :text="field.text" /></v-list-item-content>
					</v-list-item>
				</v-list>
			</v-menu>
		</div>
	</div>
</template>

<style lang="scss" scoped>
.system-filter {
	:deep(ul),
	:deep(li) {
		list-style: none;
	}

	.group {
		margin: 0;
		padding: 0;
	}

	.v-list {
		min-width: auto;
		margin: 0px 0px 10px;
		padding: 20px 20px 12px;
		border: var(--theme--border-width) solid var(--theme--border-color-subdued);
		background: var(--theme--form--field--input--background);
	}

	.buttons {
		padding: 0 10px;
		font-weight: 600;

		span {
			white-space: nowrap;
		}
	}

	.add-filter {
		color: var(--theme--primary);
	}

	&.inline {
		.v-list {
			margin: 0;
			padding: 0;
			border: 0;
			background: transparent;
		}

		&.empty .v-list {
			display: none;
		}

		.buttons {
			margin: 0;
			padding: 0;
		}

		.add-filter {
			display: flex;
			align-items: center;
			width: 100%;
			height: 30px;
			padding: 0;
			color: var(--theme--form--field--input--foreground-subdued);
			background-color: var(--theme--form--field--input--background);
			border: var(--theme--border-width) solid var(--theme--border-color-subdued);
			border-radius: 100px;
			transition: border-color var(--fast) var(--transition);

			&:hover,
			&.active {
				border-color: var(--theme--form--field--input--border-color);
			}

			&.active {
				.expand_more {
					transform: scaleY(-1);
					transition-timing-function: var(--transition-in);
				}
			}

			.add {
				margin-left: 6px;
				margin-right: 4px;
			}

			.expand_more {
				margin-left: auto;
				margin-right: 6px;
				transition: transform var(--medium) var(--transition-out);
			}
		}
	}
}

.header {
	position: relative;
	display: flex;
	align-items: center;
	width: fit-content;
	margin-right: 18px;
	margin-bottom: 8px;
	padding: 2px 6px;
	padding-right: 8px;
	background-color: var(--theme--form--field--input--background);
	border: var(--theme--border-width) solid var(--theme--border-color-subdued);
	border-radius: 100px;
	transition: border-color var(--fast) var(--transition);

	:deep(.inline-display) {
		padding-right: 0px;

		.v-icon {
			display: none;
		}
	}

	.name,
	.comparator {
		position: relative;
		z-index: 2;
		display: inline-block;
		margin-right: 8px;
		white-space: nowrap;

		&::before {
			position: absolute;
			top: 0px;
			left: -4px;
			z-index: -1;
			width: calc(100% + 8px);
			height: 100%;
			background-color: var(--theme--background-normal);
			border-radius: 6px;
			opacity: 0;
			transition: opacity var(--fast) var(--transition);
			content: '';
			pointer-events: none;
		}

		&:not(.disabled):hover::before {
			opacity: 1;
		}
	}

	.comparator {
		font-weight: 700;
	}

	.value-input {
		width: 90px;
		margin: 0;
		padding: 0;
		color: var(--green);
		line-height: 1.2;
		background-color: transparent;
		border: none;
		border-radius: 0;

		&::placeholder {
			color: var(--theme--form--field--input--foreground-subdued);
		}
	}

	.drag-handle {
		--v-icon-color: var(--theme--form--field--input--foreground-subdued);

		margin-right: 4px;
		cursor: grab;
	}

	.delete {
		--v-icon-color: var(--theme--form--field--input--foreground-subdued);
		--v-icon-color-hover: var(--theme--danger);

		position: absolute;
		top: 50%;
		left: 100%;
		padding-left: 4px;
		transform: translateY(-50%);
		opacity: 0;
		transition: opacity var(--fast) var(--transition);
	}

	&:hover {
		border-color: var(--theme--form--field--input--border-color);

		.delete {
			opacity: 1;
		}
	}
}

.row:last-child .header {
	margin-bottom: 0;
}
</style>
