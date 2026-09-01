import { computed, inject, nextTick, onBeforeUnmount, provide, ref, shallowRef, watch, type Ref } from 'vue';

/**
 * Port of `useGroupable` / `useGroupableParent` from `@directus/composables`, with the two lodash
 * helpers inlined.
 */

const isNil = (value: unknown): value is null | undefined => value === null || value === undefined;

export type GroupableInstance = {
	active: Ref<boolean>;
	value: string | number | undefined;
};

export type GroupableOptions = {
	value?: string | number;
	group?: string;
	active?: Ref<boolean>;
	watch?: boolean;
};

export type UsableGroupable = {
	active: Ref<boolean>;
	toggle: () => void;
	activate: () => void;
	deactivate: () => void;
};

export function useGroupable(options?: GroupableOptions): UsableGroupable {
	const parentFunctions = inject<any>(options?.group || 'item-group', null);

	if (isNil(parentFunctions)) {
		return {
			active: ref(false),
			toggle: () => {
				// Do nothing
			},
			activate: () => {
				// Do nothing
			},
			deactivate: () => {
				// Do nothing
			},
		};
	}

	const {
		register,
		unregister,
		toggle,
		selection,
	}: {
		register: (item: GroupableInstance) => void;
		unregister: (item: GroupableInstance) => void;
		toggle: (item: GroupableInstance) => void;
		selection: Ref<(number | string)[]>;
	} = parentFunctions;

	let startActive = false;

	if (options?.active?.value === true) startActive = true;
	if (options?.value && selection.value.includes(options.value)) startActive = true;

	const active = ref(startActive);
	const item = { active, value: options?.value };

	register(item);

	if (options?.active !== undefined && options.watch === true) {
		watch(options.active, () => {
			if (options.active === undefined) return;

			if (options.active.value === true) {
				if (active.value === false) toggle(item);
				active.value = true;
			}

			if (options.active.value === false) {
				if (active.value === true) toggle(item);
				active.value = false;
			}
		});
	}

	onBeforeUnmount(() => unregister(item));

	return {
		active,
		toggle: () => {
			toggle(item);
		},
		activate: () => {
			if (active.value === false) toggle(item);
		},
		deactivate: () => {
			if (active.value === true) toggle(item);
		},
	};
}

type GroupableParentState = {
	selection?: Ref<(string | number)[] | undefined> | Ref<readonly (string | number)[] | undefined>;
	onSelectionChange?: (newSelectionValues: readonly (string | number)[]) => void;
	onToggle?: (item: GroupableInstance) => void;
};

type GroupableParentOptions = {
	mandatory?: Ref<boolean>;
	max?: Ref<number>;
	multiple?: Ref<boolean>;
};

export function useGroupableParent(
	state: GroupableParentState = {},
	options: GroupableParentOptions = {},
	group = 'item-group',
) {
	const items = shallowRef<GroupableInstance[]>([]);
	const internalSelection = ref<(number | string)[]>([]);

	const selection = computed<readonly (number | string)[]>({
		get() {
			if (!isNil(state.selection) && !isNil(state.selection.value)) {
				return state.selection.value;
			}

			return internalSelection.value;
		},
		set(newSelection) {
			if (!isNil(state.onSelectionChange)) {
				state.onSelectionChange(newSelection);
			}

			internalSelection.value = [...newSelection];
		},
	});

	provide(group, { register, unregister, toggle, selection });

	watch(selection, updateChildren, { immediate: true });

	nextTick().then(updateChildren);

	watch(
		() => options?.mandatory?.value,
		(newValue, oldValue) => {
			if (newValue === oldValue) return;

			if (!selection.value || (selection.value.length === 0 && options?.mandatory?.value === true)) {
				if (items.value[0]) selection.value = [getValueForItem(items.value[0])];
			}
		},
	);

	return { items, selection, internalSelection, getValueForItem, updateChildren };

	function register(item: GroupableInstance) {
		items.value = [...items.value, item];
		const value = getValueForItem(item);

		if (selection.value.length === 0 && options?.mandatory?.value === true && items.value.length === 1) {
			selection.value = [value];
		}

		if (item.active.value && selection.value.includes(value) === false) {
			toggle(item);
		}
	}

	function unregister(item: GroupableInstance) {
		items.value = items.value.filter((existingItem) => existingItem !== item);
	}

	function toggle(item: GroupableInstance) {
		if (options?.multiple?.value === true) {
			toggleMultiple(item);
		} else {
			toggleSingle(item);
		}

		if (!isNil(state.onToggle)) {
			state.onToggle(item);
		}
	}

	function toggleSingle(item: GroupableInstance) {
		const itemValue = getValueForItem(item);

		if (selection.value[0] === itemValue && options?.mandatory?.value !== true) {
			selection.value = [];
			return;
		}

		if (selection.value[0] !== itemValue) {
			selection.value = [itemValue];
		}
	}

	function toggleMultiple(item: GroupableInstance) {
		const itemValue = getValueForItem(item);

		if (selection.value.includes(itemValue)) {
			if (options?.mandatory?.value === true && selection.value.length === 1) {
				updateChildren();
				return;
			}

			selection.value = selection.value.filter((value) => value !== itemValue);
			return;
		}

		if (options?.max?.value && options.max.value !== -1 && selection.value.length >= options.max.value) {
			updateChildren();
			return;
		}

		selection.value = [...selection.value, itemValue];
	}

	function getValueForItem(item: GroupableInstance) {
		return item.value || items.value.findIndex((child) => item === child);
	}

	function updateChildren() {
		items.value.forEach((item) => {
			item.active.value = selection.value.includes(getValueForItem(item));
		});
	}
}
