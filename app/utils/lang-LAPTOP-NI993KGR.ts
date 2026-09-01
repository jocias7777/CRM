/** Tiny stand-ins for the handful of lodash helpers used by the ported components. */
export const isNil = (value: unknown): value is null | undefined => value === null || value === undefined;

export function isEqual(a: unknown, b: unknown): boolean {
	if (a === b) return true;
	if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;

	const aKeys = Object.keys(a as Record<string, unknown>);
	const bKeys = Object.keys(b as Record<string, unknown>);

	if (aKeys.length !== bKeys.length) return false;

	return aKeys.every((key) => isEqual((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key]));
}

export const omit = <T extends Record<string, any>>(object: T, keys: string[]): Partial<T> => {
	const result: Record<string, any> = {};

	for (const [key, value] of Object.entries(object)) {
		if (!keys.includes(key)) result[key] = value;
	}

	return result as Partial<T>;
};

export const clamp = (value: number, lower: number, upper: number): number => Math.min(Math.max(value, lower), upper);

export function debounce<T extends (...args: any[]) => void>(fn: T, wait: number) {
	let timer: ReturnType<typeof setTimeout> | undefined;

	return (...args: Parameters<T>) => {
		if (timer) clearTimeout(timer);
		timer = setTimeout(() => fn(...args), wait);
	};
}

export const capitalize = (value: string): string => value.charAt(0).toUpperCase() + value.slice(1);

export const isArray = Array.isArray;

/** Minimal stand-in for lodash's `get` (dot paths only). */
export function get(object: any, path?: string | null, defaultValue?: any): any {
	if (!path) return defaultValue;

	const result = path
		.split('.')
		.reduce((acc, key) => (acc === null || acc === undefined ? acc : acc[key]), object);

	return result === undefined ? defaultValue : result;
}

export const clone = <T>(value: T): T => (Array.isArray(value) ? ([...value] as T) : ({ ...value } as T));

export function forEach<T extends Record<string, any>>(object: T, callback: (value: any, key: string) => void): void {
	for (const [key, value] of Object.entries(object)) callback(value, key);
}

export function pick<T extends Record<string, any>>(object: T, keys: string[]): Partial<T> {
	const result: Record<string, any> = {};

	for (const key of keys) {
		if (key in object) result[key] = object[key];
	}

	return result as Partial<T>;
}

export function throttle<T extends (...args: any[]) => void>(fn: T, wait: number) {
	let last = 0;
	let timer: ReturnType<typeof setTimeout> | undefined;

	return (...args: Parameters<T>) => {
		const now = Date.now();
		const remaining = wait - (now - last);

		if (remaining <= 0) {
			if (timer) {
				clearTimeout(timer);
				timer = undefined;
			}

			last = now;
			fn(...args);
		} else if (!timer) {
			timer = setTimeout(() => {
				last = Date.now();
				timer = undefined;
				fn(...args);
			}, remaining);
		}
	};
}
