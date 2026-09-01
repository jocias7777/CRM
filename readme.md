# CRM Panel

Réplica del shell del panel de administración de **Directus 11.4.1** (barra de módulos, navegación
de módulo, header bar, sidebar y login), construida con **Nuxt 4 + TypeScript + pnpm** y datos mock.
Sin backend: todo es frontend.

## Arrancar

```bash
pnpm install
pnpm dev          # http://localhost:3000
```

Otros comandos: `pnpm build`, `pnpm preview`, `pnpm typecheck`.

Login: cualquier correo con formato válido y cualquier contraseña entran a `/inicio`.

## Módulos

`Inicio`, `Contactos`, `Pipeline`, `Power Dialer`, `Chat`, `Usuarios`, `Reportes`, `Configuración`.

Cada uno define su navegación (con submenús), los botones de su header bar y las secciones de su
sidebar —con su contenido— en un único sitio: **`app/config/modules.ts`**. Añadir una página es
añadir una entrada de navegación ahí; la ruta la resuelve `app/pages/[...slug].vue`.

**Contactos → Empresas → Todas** (`/contactos/empresas`) trae el layout de tabla de Directus con 30
empresas de ejemplo (`app/constants/companies.ts`): cabecera fija, columna de selección con
seleccionar-todo, orden por columna, columnas redimensionables, chips de estado al estilo
`display-labels`, importes y conteos formateados, paginación y selector de elementos por página. Para
darle tabla a otra página basta con añadirle `table: { columns, rows }` a su entrada de navegación.
El resto de páginas siguen con el área central vacía.

La tabla es responsiva sin coste en cada frame: las columnas se declaran como pistas de rejilla
`minmax(minWidth, widthfr)`, así que el navegador las reajusta solo mientras el sidebar o la
navegación animan (la misma fluidez que el original, que no recalcula nada al abrirlos). El único
trabajo en JavaScript es decidir **cuántas** columnas caben — un número que sólo cambia al cruzar un
umbral —; a partir de ahí se sueltan las de `priority` más alta (última actividad, oportunidades,
contactos, sector…) en lugar de hacer scroll horizontal. Redimensionar una columna a mano fija esa
columna en píxeles y deja fluidas las demás.

### Interacción

- **Submenús**: los iconos de los hijos usan `var(--blue)` (el azul de la paleta de Directus, en
  `_colors.scss`), un tono distinto al verde de marca de los padres para que los dos niveles no se
  confundan. Se abren y cierran libremente (`v-list :mandatory="false"`, como la navegación de
  contenido de Directus) y su estado se recuerda por módulo. El grupo padre mantiene su recuadro
  mientras estás en una de sus páginas, y el módulo activo mantiene el suyo en la barra oscura.
- **Botones del header**: cada uno hace lo que hace en Directus. Los destructivos abren el `v-card`
  de confirmación dentro de un `v-dialog` (Cancelar / acción en rojo), el de refrescar muestra el
  spinner del botón, los de play / pausa / filtro alternan su estado, y los que en Directus abren un
  panel (rango de fechas, historial, columnas) despliegan su sección del sidebar. El botón primario
  abre el diálogo de creación.
- **Panel derecho**: la sección *Información* lleva la **X** del `sidebar-detail` original para
  cerrarlo, cada sección tiene su contenido (selects, radios, checkboxes, descripciones y botones
  `small full-width`) y al pie queda fijo el botón *Registro de actividad*.
- **Buscador**: al pulsar el icono de filtro se despliega el panel del `system-filter` en línea de
  Directus — pastilla *Agregar Filtro* con su menú de campos, y por cada regla campo / comparador /
  valor con su X para eliminarla. El contador de reglas sale en el badge del icono.
- **Contactos → Importar / Exportar**: cada submenú trae el contenido de su equivalente en
  `localhost:8055`, no una tabla. *Importar CSV* es el bloque de `export-sidebar-detail.vue` —
  selector de archivo con su vista previa de extensión, botón *Empezar Importación* y barra de
  progreso. *Exportar CSV* es el formulario completo de su `v-drawer` — formato, límite, ubicación y
  carpeta (con el `folder-picker` anidable), el aviso que cuenta cuántos elementos se exportarían,
  campo y dirección de orden, búsqueda de texto, el `system-filter` en su variante con recuadro (no
  la del buscador) y el picker de campos arrastrable de `system-fields.vue`. *Historial* es
  `revisions-sidebar-detail.vue`: revisiones agrupadas por fecha con su punto de color por acción,
  su línea de tiempo y paginación. *Mapeo de campos* es `fields-management.vue`: la rejilla de dos
  columnas de `field-select`, arrastrable con `vuedraggable` exactamente como el original
  (`animation: 150`, `force-fallback`, imagen de arrastre oculta), con su menú de ancho / visibilidad
  / duplicar / borrar. Como en la v11, *Exportar CSV* y *Mapeo de campos* no ocupan todo el ancho del
  contenido: quedan acotados al `max-width` que tienen en el original (856px del `v-drawer`, 800px de
  la página de modelo de datos).

El nombre del proyecto, su descriptor, su color y su logo salen de `app/constants/index.ts`
(`PROJECT`). El color de marca es **`#017737`**, el verde de Pipedrive: `--theme--primary` apunta a
`--project-color`, así que cambiando esa constante cambia todo el acento del panel (barra de módulos,
iconos, botones primarios, focus rings, chips, degradado del login). Poniendo una imagen en
`project_logo` se sustituye el logo del módulo bar y el del login, igual que hace Directus.

## De dónde sale el diseño

Todo está portado del tag **`v11.4.1`** del repositorio oficial de Directus (extraído con
`git archive v11.4.1 app/src packages/themes`), no reimplementado a ojo:

| Aquí | Origen en Directus v11.4.1 |
| --- | --- |
| `app/assets/styles/*` | `app/src/styles/*` (variables, base, colores, mixins, tipografías, tooltip) |
| `app/assets/fonts/*` | `app/src/assets/fonts/*` (Inter, Fira Mono, Merriweather, Material Symbols) |
| `app/assets/sprite.svg`, `logo-*.svg` | `app/src/assets/*`, `app/src/views/public/*` |
| `app/utils/theme-light.ts`, `theme-dark.ts` | `packages/themes/src/themes/{light,dark}/default.ts` |
| `app/utils/rules-to-css-vars.ts` | `packages/themes/src/utils/rules-to-css-vars.ts` |
| `app/components/v-*.vue` | `app/src/components/v-*.vue` |
| `app/components/private-view.vue`, `header-bar*.vue`, `module-bar*.vue`, `project-info.vue`, `sidebar-detail*.vue`, `sidebar-button.vue`, `notifications-preview.vue`, `search-input.vue` | `app/src/views/private/**` |
| `app/components/public-view.vue`, `login-form.vue`, `input-password.vue` | `app/src/views/public`, `app/src/routes/login` |
| `app/composables/use-groupable.ts`, `use-size-class.ts`, `use-sync.ts` | `packages/composables/src/*` |
| `app/composables/use-app-store.ts`, `use-local-storage.ts` | `@directus/stores`, `app/src/composables/*` |
| `app/components/v-select/*`, `v-menu.vue`, `v-radio.vue`, `v-checkbox.vue` | `app/src/components/*` (usan `@popperjs/core`, igual que el original) |
| `app/components/sidebar-section.vue` | markup de `refresh-` / `archive-` / `layout-sidebar-detail.vue` |
| `app/components/header-action.vue` | botones y diálogos de `app/src/modules/content/routes/collection.vue` |
| `app/components/v-table/*`, `v-pagination.vue` | `app/src/components/v-table/*`, `v-pagination.vue` |
| `app/components/layout-tabular.vue` | `app/src/layouts/tabular/tabular.vue` |
| `app/components/value-null.vue`, `display-color.vue`, `transition/transition-bounce.vue` | `app/src/views/private/components/value-null.vue`, `app/src/displays/color`, `app/src/components/transition/bounce.vue` |
| `app/directives/*` | `app/src/directives/*` (tooltip propio de la v11, sin librerías) |
| `app/components/data-import.vue`, `data-export.vue` | bloques de importar/exportar de `app/src/views/private/components/export-sidebar-detail.vue` |
| `app/components/v-remove.vue`, `folder-picker.vue`, `folder-picker-list-item.vue` | `app/src/components/v-remove.vue`, `app/src/views/private/components/folder-picker{,-list-item}.vue` |
| `app/components/system-fields.vue` | `app/src/interfaces/_system/system-fields/system-fields.vue` |
| `app/components/data-fields.vue`, `field-select.vue`, `field-select-menu.vue` | `app/src/modules/settings/routes/data-model/fields/components/{fields-management,field-select,field-select-menu}.vue` |
| `app/components/data-revisions.vue`, `revisions-date-group.vue`, `revision-item.vue` | `app/src/views/private/components/{revisions-sidebar-detail,revisions-date-group,revision-item}.vue` |
| `app/utils/readable-mime-type.ts`, `hide-drag-image.ts` | `app/src/utils/readable-mime-type/index.ts`, `app/src/utils/hide-drag-image.ts` |

Medidas de la v11 respetadas: barra de módulos 60px, navegación 220px redimensionable
(`v-resizeable`), sidebar 280px que colapsa a 60px, header de 61px con headline + título de 24px,
botones de acción redondos, `border-radius` 6px y `border-width` 2px del tema.

Los textos en español son los de los propios ficheros de traducción de Directus (`es-419`), que es
el idioma del panel en `localhost:8055`.

### Qué se omite

Las capas que dependen del API: licencia, extensiones, permisos, layouts de colección, el filtro
avanzado del buscador, breadcrumbs dinámicos, el indicador de latencia y la lista de notificaciones
(el botón “Registro de actividad” del pie del sidebar sí está, con el panel vacío).

### Verificación

Cada fichero portado se ha comparado con `diff` contra su original de la v11.4.1: todos los bloques
`<style>` son idénticos byte a byte, y las únicas diferencias en `<script>` son los cambios de
`import` (stores y utilidades de Directus por sus equivalentes locales). Las medidas se han
comprobado además con `getComputedStyle` en el navegador: barra de módulos 60px con botones 60x60 e
iconos de 24px, `v-list.nav` con padding 12px e items de 36px / radio 4px / margen 2px, iconos de
lista con margen 4px 0 y 8px a la derecha, contenido de item con padding 4px 0, submenús indentados
18px, divisores de 2px con `max-width: calc(100% - 16px)`, header de 61px con margen 24px 0 y padding
0 32px, headline de 12px/600, título de 24px/34px/700, botones de acción de 44px redondos, sidebar de
280px que colapsa a 60px con filas de 60px y `html { font-size: 14px }`.
