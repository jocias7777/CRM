/** Minimal stand-in for lodash's `isMatch`: true when `source` is a subset of `object`. */
export function isMatch(object: Record<string, any>, source: Record<string, any>): boolean {
	return Object.entries(source).every(([key, value]) => {
		const target = object?.[key];

		if (Array.isArray(value) && Array.isArray(target)) {
			return value.length === target.length && value.every((entry, index) => entry === target[index]);
		}

		if (value && typeof value === 'object' && target && typeof target === 'object') {
			return isMatch(target, value);
		}

		return target === value;
	});
}
