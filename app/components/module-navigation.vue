<script setup lang="ts">
import { useLocalStorage } from '@vueuse/core';
import type { ModuleDefinition, NavGroup, NavLink } from '~/config/types';
import { isDivider, isGroup } from '~/config/types';

/**
 * The module navigation rendered in the second panel. Same markup as the Directus v11.4.1 module
 * navigations: `v-list nav :mandatory="false"` with the open groups kept in a model (as
 * `app/src/modules/content/components/navigation.vue` does), a plain `v-text-overflow` inside the
 * item content, and the `span.label` + `v-chip` variant of the settings navigation for items that
 * carry a chip.
 */
const { module } = defineProps<{ module: ModuleDefinition }>();

const route = useRoute();

/** Which groups are expanded, remembered per module like Directus remembers its open collections. */
const activeGroups = useLocalStorage<string[]>(`module-navigation-open-${module.id}`, []);

/**
 * The nested items take the blue of the Directus palette (`$blue` in `_colors.scss`), a different
 * hue from the brand green of their parents so the two levels never blur together.
 */
const CHILD_ICON_COLOR = 'var(--blue)';

const asGroup = (entry: unknown) => entry as NavGroup;
const asLink = (entry: unknown) => entry as NavLink;

/** Keeps the parent row highlighted while one of its children is the current page. */
const groupActive = (group: NavGroup) => group.children.some((child) => child.to === route.path);
</script>

<template>
	<v-list v-model="activeGroups" scope="module-navigation" nav :mandatory="false">
		<template v-for="(entry, index) in module.nav">
			<v-divider v-if="isDivider(entry)" :key="`divider-${index}`" />

			<v-list-group
				v-else-if="isGroup(entry)"
				:key="`group-${asGroup(entry).name}`"
				:value="asGroup(entry).name"
				:active="groupActive(asGroup(entry))"
				scope="module-navigation"
				arrow-placement="after"
			>
				<template #activator>
					<v-list-item-icon><v-icon :name="asGroup(entry).icon" /></v-list-item-icon>
					<v-list-item-content><v-text-overflow :text="asGroup(entry).name" /></v-list-item-content>
				</template>

				<v-list-item v-for="child in asGroup(entry).children" :key="child.to" :to="child.to">
					<v-list-item-icon><v-icon :name="child.icon" :color="CHILD_ICON_COLOR" /></v-list-item-icon>
					<v-list-item-content>
						<span v-if="child.chip" class="label">
							<v-text-overflow class="label" :text="child.name" />
							<v-chip class="chip" outlined x-small>{{ child.chip }}</v-chip>
						</span>
						<v-text-overflow v-else :text="child.name" />
					</v-list-item-content>
				</v-list-item>
			</v-list-group>

			<v-list-item v-else :key="asLink(entry).to" :to="asLink(entry).to" exact>
				<v-list-item-icon><v-icon :name="asLink(entry).icon" /></v-list-item-icon>
				<v-list-item-content>
					<span v-if="asLink(entry).chip" class="label">
						<v-text-overflow class="label" :text="asLink(entry).name" />
						<v-chip class="chip" outlined x-small>{{ asLink(entry).chip }}</v-chip>
					</span>
					<v-text-overflow v-else :text="asLink(entry).name" />
				</v-list-item-content>
			</v-list-item>
		</template>
	</v-list>
</template>

<style scoped>
.label {
	display: flex;
	align-items: center;
}

.chip {
	--v-chip-color: var(--theme--primary);
	--v-chip-background-color: var(--theme--primary-subdued);
	margin-inline-start: auto;
}
</style>
