/**
 * Directus declares `#dialog-outlet` / `#menu-outlet` in its `index.html`; Nuxt owns the document,
 * so the same teleport targets are created here before the app mounts.
 */
export default defineNuxtPlugin(() => {
	for (const id of ['dialog-outlet', 'menu-outlet']) {
		if (document.getElementById(id)) continue;

		const element = document.createElement('div');
		element.id = id;
		document.body.appendChild(element);
	}
});
