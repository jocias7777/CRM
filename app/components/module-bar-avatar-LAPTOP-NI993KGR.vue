<script setup lang="ts">
import { computed, ref } from 'vue';
import { useAppStore } from '~/composables/use-app-store';
import { CURRENT_USER, UNREAD_NOTIFICATIONS } from '~/constants/mock';

/** Port of `app/src/views/private/components/module-bar-avatar.vue` (Directus v11.4.1), mocked user. */
const router = useRouter();
const appStore = useAppStore();

const unread = computed(() => UNREAD_NOTIFICATIONS);

const signOutActive = ref(false);

const avatarURL = computed<string | null>(() => CURRENT_USER.avatar);

const userProfileLink = computed<string>(() => `/usuarios/perfil`);

const userFullName = `${CURRENT_USER.first_name} ${CURRENT_USER.last_name}`;

function signOut() {
	signOutActive.value = false;
	router.push('/login');
}
</script>

<template>
	<div class="module-bar-avatar">
		<v-badge :value="unread" :disabled="unread == 0" class="notifications-badge">
			<v-button
				v-tooltip.right="'Notificaciones'"
				tile
				icon
				x-large
				class="notifications"
				@click="appStore.notificationsDrawerOpen = true"
			>
				<v-icon name="notifications" />
			</v-button>
		</v-badge>

		<v-hover v-slot="{ hover }">
			<v-dialog v-model="signOutActive" @esc="signOutActive = false">
				<template #activator="{ on }">
					<transition name="sign-out">
						<v-button v-if="hover" v-tooltip.right="'Cerrar Sesión'" tile icon x-large class="sign-out" @click="on">
							<v-icon name="logout" />
						</v-button>
					</transition>
				</template>

				<v-card>
					<v-card-title>¿Realmente desea cerrar sesión?</v-card-title>
					<v-card-actions>
						<v-button secondary @click="signOutActive = !signOutActive"> Cancelar </v-button>
						<v-button @click="signOut">Cerrar Sesión</v-button>
					</v-card-actions>
				</v-card>
			</v-dialog>

			<router-link :to="userProfileLink">
				<v-avatar v-tooltip.right="userFullName" tile large :class="{ 'no-avatar': !avatarURL }">
					<v-icon name="account_circle" />
				</v-avatar>
			</router-link>
		</v-hover>
	</div>
</template>

<style lang="scss" scoped>
.module-bar-avatar {
	position: relative;

	.v-avatar {
		--v-button-color: var(--theme--navigation--modules--button--foreground);
		--v-button-color-hover: var(--white);
		--v-avatar-color: var(--theme--navigation--modules--background);

		position: relative;
		z-index: 3;
		overflow: visible;

		.avatar-image {
			opacity: 0.8;
			transition: opacity var(--fast) var(--transition);
		}

		&.no-avatar {
			&::after {
				position: absolute;
				top: -1px;
				right: 8px;
				left: 8px;
				height: var(--theme--border-width);
				background-color: var(--theme--navigation--modules--button--foreground);
				opacity: 0.25;
				content: '';
			}
		}

		.v-icon {
			--v-icon-color: var(--theme--navigation--modules--button--foreground);
		}

		&:hover {
			.avatar-image {
				opacity: 1;
			}

			.v-icon {
				--v-icon-color: var(--theme--navigation--modules--button--foreground-hover);
			}
		}
	}

	.notifications-badge {
		--v-badge-offset-x: 16px;
		--v-badge-offset-y: 16px;
	}

	.notifications {
		--v-button-color: var(--theme--navigation--modules--button--foreground);
		--v-button-color-hover: var(--theme--navigation--modules--button--foreground-hover);
		--v-button-background-color: var(--theme--navigation--modules--background);
		--v-button-background-color-hover: var(--theme--navigation--modules--background);
	}

	.sign-out {
		--v-button-color: var(--theme--navigation--modules--button--foreground);
		--v-button-color-hover: var(--theme--navigation--modules--button--foreground-hover);
		--v-button-background-color: var(--theme--navigation--modules--background);
		--v-button-background-color-hover: var(--theme--navigation--modules--background);

		position: absolute;
		top: 0;
		left: 0;
		z-index: 2;
		transition: transform var(--fast) var(--transition);
	}

	.sign-out-enter-active,
	.sign-out-leave-active {
		transform: translateY(0%);
	}

	.sign-out-enter-from,
	.sign-out-leave-to {
		transform: translateY(-100%);

		@media (min-width: 960px) {
			transform: translateY(100%);
		}
	}
}
</style>
