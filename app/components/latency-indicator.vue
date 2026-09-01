<script setup lang="ts">
import { computed } from 'vue';

/**
 * Port of `app/src/views/private/components/latency-indicator.vue` (Directus v11.4.1). There is no
 * API to measure, so the mock reports an excellent connection.
 */
const avgLatency = 120;

const connectionStrength = computed(() => {
	if (avgLatency <= 250) return 4;
	else if (avgLatency > 250 && avgLatency <= 500) return 3;
	else if (avgLatency > 500 && avgLatency <= 750) return 2;
	return 1;
});

const latencyTooltip = computed(() => {
	switch (connectionStrength.value) {
		case 4:
			return `Conexión excelente\n(${avgLatency}ms de latencia)`;
		case 3:
			return `Conexión buena\n(${avgLatency}ms de latencia)`;
		case 2:
			return `Conexión regular\n(${avgLatency}ms de latencia)`;
		default:
			return `Conexión pobre\n(${avgLatency}ms de latencia)`;
	}
});

const icon = computed(() => {
	switch (connectionStrength.value) {
		case 4:
			return 'signal_wifi_4_bar';
		case 3:
			return 'signal_wifi_3_bar';
		case 2:
			return 'signal_wifi_2_bar';
		default:
			return 'signal_wifi_1_bar';
	}
});
</script>

<template>
	<div v-tooltip.bottom.end="latencyTooltip" class="latency-indicator">
		<v-icon :name="icon" />
	</div>
</template>

<style lang="scss" scoped>
.v-progress-circular {
	--v-progress-circular-size: 23px;
}
</style>
