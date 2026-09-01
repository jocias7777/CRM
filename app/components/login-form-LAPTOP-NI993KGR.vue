<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';

/**
 * Port of `app/src/routes/login/components/login-form/login-form.vue` (Directus v11.4.1). The API
 * call is mocked: any well formed email plus a password signs in.
 */
const router = useRouter();

const loggingIn = ref(false);
const email = ref<string | null>(null);
const password = ref<string | null>(null);
const error = ref<string | null>(null);

const errorFormatted = computed(() => {
	if (error.value === 'INVALID_PAYLOAD' || error.value === 'INVALID_CREDENTIALS') {
		return 'Usuario o contraseña incorrectos.';
	}

	return error.value;
});

async function onSubmit() {
	// Simple RegEx, not for validation, but to prevent unnecessary login requests when the value is clearly invalid
	const isEmail = !!email.value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);

	if (!isEmail || password.value === null || password.value === '') {
		error.value = 'INVALID_PAYLOAD';
		return;
	}

	loggingIn.value = true;
	error.value = null;

	// Stand-in for the `/auth/login` request
	await new Promise((resolve) => setTimeout(resolve, 600));

	loggingIn.value = false;

	if (import.meta.client) window.localStorage.setItem('crm-authenticated', 'true');

	router.push('/inicio');
}
</script>

<template>
	<form novalidate @submit.prevent="onSubmit">
		<v-input v-model="email" autofocus autocomplete="username" type="email" placeholder="Correo Electrónico" />
		<input-password :value="password" autocomplete="current-password" @input="password = $event" />

		<v-notice v-if="error" type="warning">
			{{ errorFormatted }}
		</v-notice>
		<div class="buttons">
			<v-button class="sign-in" type="submit" :loading="loggingIn" large>
				<v-text-overflow text="Iniciar Sesión" />
			</v-button>
			<nuxt-link to="/reset-password" class="forgot-password"> He olvidado mi Contraseña </nuxt-link>
		</div>
	</form>
</template>

<style lang="scss" scoped>
.v-input,
.v-notice {
	margin-bottom: 20px;
}

.buttons {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.forgot-password {
	color: var(--theme--foreground-subdued);
	transition: color var(--fast) var(--transition);

	&:hover {
		color: var(--theme--foreground);
	}
}

.sign-in {
	max-width: 50%;
}
</style>
