<script setup lang="ts">
import { ref } from 'vue';

/** Port of `app/src/routes/reset-password/*` (Directus v11.4.1); the request is mocked. */
const email = ref<string | null>(null);
const sending = ref(false);
const done = ref(false);

useHead({ title: 'Restablecer Contraseña' });

async function onSubmit() {
	sending.value = true;
	await new Promise((resolve) => setTimeout(resolve, 600));
	sending.value = false;
	done.value = true;
}
</script>

<template>
	<public-view>
		<h1 class="type-title">Restablecer Contraseña</h1>

		<form @submit.prevent="onSubmit">
			<v-input v-model="email" autofocus autocomplete="username" type="email" placeholder="Correo Electrónico" />
			<v-notice v-if="done" type="success">
				Si el correo está registrado, recibirás un enlace para restablecer tu contraseña.
			</v-notice>
			<div class="buttons">
				<v-button type="submit" :loading="sending" large>Restablecer</v-button>
				<nuxt-link to="/login" class="sign-in">Iniciar Sesión</nuxt-link>
			</div>
		</form>

		<template #notice>
			<v-icon name="lock" left />
			No Autenticado
		</template>
	</public-view>
</template>

<style lang="scss" scoped>
h1 {
	margin-bottom: 20px;
}

.buttons {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.v-input,
.v-notice {
	margin-bottom: 20px;
}

.sign-in {
	color: var(--theme--foreground-subdued);
	transition: color var(--fast) var(--transition);

	&:hover {
		color: var(--theme--foreground);
	}
}
</style>
