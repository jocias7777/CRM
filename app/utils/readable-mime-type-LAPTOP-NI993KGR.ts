/**
 * Port of `app/src/utils/readable-mime-type/index.ts` (Directus v11.4.1). The original resolves the
 * extension out of `extensions.json`, a map of every mime type Directus knows; the import input
 * only accepts `text/csv, application/json`, so those are the entries kept here.
 */
const extensions: Record<string, string> = {
	'text/csv': 'csv',
	'application/json': 'json',
};

export function readableMimeType(type: string, extension = false): string | null {
	if (extension) {
		return extensions[type] ?? null;
	}

	return null;
}
