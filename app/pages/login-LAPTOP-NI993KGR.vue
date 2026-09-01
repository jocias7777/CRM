<script setup lang="ts">
/** Port of `app/src/routes/login/login.vue` (Directus v11.4.1) */
useHead({ title: 'Iniciar Sesión' });
</script>

<template>
	<public-view>
		<div class="header">
			<h1 class="type-title"><v-text-overflow text="Iniciar Sesión" /></h1>
		</div>

		<login-form />

		<template #notice>
			<v-icon name="lock" left />
			No Autenticado
		</template>
	</public-view>
</template>

<style lang="scss" scoped>
h1 {
	overflow: hidden;
}

.header {
	display: flex;
	align-items: end;
	justify-content: space-between;
	margin-bottom: 20px;

	.type-title {
		margin-bottom: 0;
	}

	.provider-select {
		margin-bottom: 8px;
	}
}
</style>
