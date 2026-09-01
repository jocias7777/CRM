<script setup lang="ts">
import { ref } from 'vue';

/** Port of `app/src/interfaces/_system/system-input-password/input-password.vue` (Directus v11.4.1) */
defineOptions({ inheritAttrs: false });

withDefaults(
	defineProps<{
		value?: string | null;
		autofocus?: boolean;
		autocomplete?: string | null;
		placeholder?: string;
		disabled?: boolean;
	}>(),
	{
		value: null,
		autofocus: false,
		autocomplete: 'new-password',
		disabled: false,
	},
);

const emit = defineEmits<{
	input: [value: string];
}>();

const hidden = ref<boolean>(true);

function toggleHidePassword() {
	hidden.value = !hidden.value;
}
</script>

<template>
	<v-input
		:model-value="value"
		:type="hidden ? 'password' : 'text'"
		:autocomplete="autocomplete ?? undefined"
		:autofocus="autofocus"
		:placeholder="placeholder ?? 'Contraseña'"
		:disabled="disabled"
		@update:model-value="emit('input', $event)"
	>
		<template #append>
			<v-icon
				v-tooltip="hidden ? 'Mostrar Contraseña' : 'Ocultar Contraseña'"
				:name="hidden ? 'visibility' : 'visibility_off'"
				clickable
				@click="toggleHidePassword"
			/>
		</template>
	</v-input>
</template>
