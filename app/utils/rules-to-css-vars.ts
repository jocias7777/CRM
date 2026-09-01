/**
 * Port of `packages/themes/src/utils/rules-to-css-vars.ts` from the Directus repo.
 *
 * The rule tree is flattened with a `--` delimiter and every segment is decamelized, so
 * `navigation.modules.button.foregroundHover` becomes
 * `--theme--navigation--modules--button--foreground-hover`.
 */

export type ThemeRules = { [key: string]: string | number | ThemeRules };

const decamelize = (value: string) => value.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase();

const flatten = (rules: ThemeRules, prefix = ''): Record<string, string | number> => {
	const result: Record<string, string | number> = {};

	for (const [key, value] of Object.entries(rules)) {
		const path = prefix ? `${prefix}--${key}` : key;

		if (typeof value === 'object' && value !== null) {
			Object.assign(result, flatten(value, path));
		} else {
			result[path] = value;
		}
	}

	return result;
};

export const rulesToCssVars = (rules: ThemeRules): Record<string, string | number> => {
	const flattened = flatten(rules);
	const result: Record<string, string | number> = {};

	for (const [key, value] of Object.entries(flattened)) {
		result[`--theme--${decamelize(key)}`] = value;
	}

	return result;
};

export const rulesToCssString = (rules: ThemeRules, selector = ':root'): string => {
	const variables = Object.entries(rulesToCssVars(rules))
		.map(([key, value]) => `${key}: ${value};`)
		.join(' ');

	return `${selector} {${variables}}`;
};
