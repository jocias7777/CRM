<script setup lang="ts">
import { computed, ref, useAttrs } from 'vue';
import { omit } from '~/utils/lang';

/**
 * Port of `app/src/components/v-input.vue` (Directus v11.4.1). The slug / db-safe / number-stepper
 * logic of the original is left out; everything that affects rendering is kept verbatim.
 */
defineOptions({ inheritAttrs: false });

const props = withDefaults(
	defineProps<{
		/** Autofocusses the input on render */
		autofocus?: boolean;
		/** Set the disabled state for the input */
		disabled?: boolean;
		/** If the input should be clickable */
		clickable?: boolean;
		/** Prefix the users value with a value */
		prefix?: string;
		/** Show a value at the end of the input */
		suffix?: string;
		/** Render the input with 100% width */
		fullWidth?: boolean;
		/** What text to display if the input is empty */
		placeholder?: string | number;
		/** Used to model the value written inside the input */
		modelValue?: string | number | null;
		/** Defines the type of the input */
		type?: string;
		/** The maximum amount of characters that can be entered */
		maxLength?: number;
		/** Force the focus state */
		active?: boolean;
		/** The kind of autocompletion the browser should do on the input */
		autocomplete?: string;
		/** Makes the input smaller */
		small?: boolean;
	}>(),
	{
		autofocus: false,
		disabled: false,
		clickable: false,
		prefix: undefined,
		suffix: undefined,
		fullWidth: true,
		placeholder: undefined,
		modelValue: undefined,
		type: 'text',
		active: false,
		autocomplete: 'off',
		small: false,
	},
);

const emit = defineEmits(['click', 'update:modelValue', 'focus']);

const attrs = useAttrs();

const input = ref<HTMLInputElement | null>(null);

const attributes = computed(() => omit(attrs, ['class']));

const listeners = computed(() => ({
	input: (event: Event) => emit('update:modelValue', (event.target as HTMLInputElement).value),
	focus: (event: FocusEvent) => emit('focus', event),
}));

const classes = computed(() => [
	{
		'full-width': props.fullWidth,
		'has-click': props.clickable,
		disabled: props.disabled,
		small: props.small,
	},
]);
</script>

<template>
	<div class="v-input" :class="classes" @click="$emit('click', $event)">
		<div v-if="$slots['prepend-outer']" class="prepend-outer">
			<slot name="prepend-outer" :value="modelValue" :disabled="disabled" />
		</div>
		<div class="input" :class="{ disabled, active }">
			<div v-if="$slots.prepend" class="prepend">
				<slot name="prepend" :value="modelValue" :disabled="disabled" />
			</div>
			<span v-if="prefix" class="prefix">{{ prefix }}</span>
			<slot name="input">
				<input
					ref="input"
					v-focus="autofocus"
					v-bind="attributes"
					:placeholder="placeholder ? String(placeholder) : undefined"
					:autocomplete="autocomplete"
					:type="type"
					:maxlength="maxLength"
					:disabled="disabled"
					:value="modelValue === undefined || modelValue === null ? '' : String(modelValue)"
					v-on="listeners"
				/>
			</slot>
			<span v-if="suffix" class="suffix">{{ suffix }}</span>
			<div v-if="$slots.append" class="append">
				<slot name="append" :value="modelValue" :disabled="disabled" />
			</div>
		</div>
		<div v-if="$slots['append-outer']" class="append-outer">
			<slot name="append-outer" :value="modelValue" :disabled="disabled" />
		</div>
	</div>
</template>

<style lang="scss" scoped>
/**
	Available component overrides:

	--v-input-font-family         [--theme--fonts--sans--font-family]
	--v-input-placeholder-color   [--theme--foreground-subdued]
	--v-input-color               [--theme--form--field--input--foreground]
	--v-input-background-color    [--theme--form--field--input--background]
	--v-input-border-color        [--theme--form--field--input--border-color]
	--v-input-border-color-hover  [--theme--form--field--input--border-color-hover]
	--v-input-border-color-focus  [--theme--form--field--input--border-color-focus]
	--v-input-border-radius       [--theme--border-radius]
*/

.v-input {
	--arrow-color: var(--theme--form--field--input--border-color);
	--v-icon-color: var(--theme--foreground-subdued);

	display: flex;
	align-items: center;
	width: max-content;
	height: var(--theme--form--field--input--height);

	.prepend-outer {
		margin-right: 8px;
	}

	.input {
		position: relative;
		display: flex;
		flex-grow: 1;
		align-items: center;
		height: 100%;
		padding: var(--theme--form--field--input--padding);
		padding-top: 0px;
		padding-bottom: 0px;
		color: var(--v-input-color, var(--theme--form--field--input--foreground));
		font-family: var(--v-input-font-family, var(--theme--fonts--sans--font-family));
		background-color: var(--v-input-background-color, var(--theme--form--field--input--background));
		border: var(--theme--border-width) solid var(--v-input-border-color, var(--theme--form--field--input--border-color));
		border-radius: var(--v-input-border-radius, var(--theme--border-radius));
		transition: var(--fast) var(--transition);
		transition-property: border-color, box-shadow;
		box-shadow: var(--theme--form--field--input--box-shadow);

		.prepend {
			margin-right: 8px;
		}

		.step-up {
			margin-bottom: -8px;
		}

		.step-down {
			margin-top: -8px;
		}

		.step-up,
		.step-down {
			--v-icon-color: var(--arrow-color);

			display: block;

			&:hover:not(.disabled) {
				--arrow-color: var(--theme--primary);
			}

			&:active:not(.disabled) {
				transform: scale(0.9);
			}

			&.disabled {
				--arrow-color: var(--v-input-border-color);

				cursor: auto;
			}
		}

		&:hover {
			--arrow-color: var(--v-input-border-color-hover, var(--theme--form--field--input--border-color-hover));

			color: var(--v-input-color);
			background-color: var(--theme--form--field--input--background);
			border-color: var(--v-input-border-color-hover, var(--theme--form--field--input--border-color-hover));
			box-shadow: var(--theme--form--field--input--box-shadow-hover);
		}

		&:focus-within,
		&.active {
			--arrow-color: var(--v-input-border-color-hover, var(--theme--form--field--input--border-color-hover));

			color: var(--v-input-color);
			background-color: var(--theme--form--field--input--background);
			border-color: var(--v-input-border-color-focus, var(--theme--form--field--input--border-color-focus));
			box-shadow: var(--theme--form--field--input--box-shadow-focus);
		}

		&.disabled {
			--arrow-color: var(--v-input-border-color);

			color: var(--theme--foreground-subdued);
			background-color: var(--theme--form--field--input--background-subdued);
			border-color: var(--v-input-border-color, var(--theme--form--field--input--border-color));
		}

		.prefix,
		.suffix {
			color: var(--theme--foreground-subdued);
		}

		.append {
			flex-shrink: 0;
			margin-left: 8px;
		}
	}

	input {
		flex-grow: 1;
		width: 20px; /* allows flex to grow/shrink to allow for slots */
		height: 100%;
		padding: var(--theme--form--field--input--padding);
		padding-right: 0px;
		padding-left: 0px;
		font-family: var(--v-input-font-family, var(--theme--fonts--sans--font-family));
		background-color: transparent;
		border: none;
		appearance: none;

		&::placeholder {
			color: var(--v-input-placeholder-color, var(--theme--foreground-subdued));
		}

		&::-webkit-outer-spin-button,
		&::-webkit-inner-spin-button {
			margin: 0;
			appearance: none;
		}

		&:focus {
			border-color: var(--v-input-border-color-focus, var(--theme--form--field--input--border-color-focus));
		}

		/* Firefox */

		&[type='number'] {
			appearance: textfield;
		}
	}

	&.small {
		height: 38px;

		.input {
			padding: 8px 12px;
		}
	}

	&.full-width {
		width: 100%;

		.input {
			width: 100%;
		}
	}

	&.has-click {
		cursor: pointer;

		&.disabled {
			cursor: auto;
		}

		input {
			pointer-events: none;

			.prefix,
			.suffix {
				color: var(--theme--foreground-subdued);
			}
		}

		.append-outer {
			margin-left: 8px;
		}
	}
}
</style>
