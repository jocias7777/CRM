import { EMPRESAS } from '~/constants/companies';
import type { ModuleDefinition, NavGroup, NavLink, ResolvedPage } from './types';
import { isDivider, isGroup } from './types';

/**
 * Every module in the module bar, its module navigation (the second panel), the header bar actions
 * of its pages and the sections of its right hand sidebar.
 */
export const MODULES: ModuleDefinition[] = [
	{
		id: 'inicio',
		name: 'Inicio',
		icon: 'home',
		to: '/inicio',
		filterFields: [
			{ text: 'Título', value: 'title' },
			{ text: 'Tipo', value: 'type' },
			{ text: 'Responsable', value: 'owner' },
			{ text: 'Estado', value: 'status' },
			{ text: 'Fecha', value: 'date' },
		],
		actions: [
			{ type: 'button', icon: 'refresh', tooltip: 'Actualizar', behaviour: 'loading' },
			{
				type: 'button',
				icon: 'bookmark',
				tooltip: 'Guardar vista',
				kind: 'warning',
				behaviour: 'dialog',
				dialogTitle: 'Guardar vista',
				dialogText: 'Se guardará la disposición actual del panel como tu vista personal de inicio.',
				confirmLabel: 'Guardar',
			},
			{
				type: 'button',
				icon: 'edit',
				tooltip: 'Editar panel',
				behaviour: 'dialog',
				dialogTitle: 'Editar panel',
				dialogText: 'Reorganiza los bloques del panel y elige qué indicadores quieres ver.',
				confirmLabel: 'Editar',
			},
		],
		primary: {
			icon: 'add',
			label: 'Crear',
			tooltip: 'Crear registro',
			dialogTitle: 'Crear registro',
			dialogText: 'Elige desde el panel qué quieres crear: un contacto, una oportunidad, una llamada o una nota.',
			confirmLabel: 'Crear',
		},
		sidebar: [
			{
				id: 'inicio-info',
				title: 'Información',
				icon: 'info',
				close: true,
				description:
					'El panel de inicio reúne la actividad reciente del equipo, tus tareas pendientes y los indicadores del mes. Usa los accesos rápidos de la navegación para crear registros sin salir de esta página.',
			},
			{
				id: 'inicio-panel',
				title: 'Opciones del panel',
				icon: 'tune',
				fields: [
					{
						type: 'select',
						label: 'Rango de fechas',
						value: '30d',
						options: [
							{ text: 'Hoy', value: 'today' },
							{ text: 'Últimos 7 días', value: '7d' },
							{ text: 'Últimos 30 días', value: '30d' },
							{ text: 'Este trimestre', value: 'quarter' },
						],
					},
					{
						type: 'select',
						label: 'Equipo',
						value: 'all',
						options: [
							{ text: 'Todos los equipos', value: 'all' },
							{ text: 'Ventas', value: 'ventas' },
							{ text: 'Soporte', value: 'soporte' },
							{ text: 'Marketing', value: 'marketing' },
						],
					},
					{ type: 'checkbox', label: 'Mostrar solo mis registros', value: false },
				],
			},
			{
				id: 'inicio-refresh',
				title: 'Intervalo de actualización',
				icon: 'sync_disabled',
				fields: [
					{
						type: 'select',
						label: 'Intervalo de actualización',
						value: null,
						options: [
							{ text: 'Sin refresco', value: null },
							{ text: 'Cada 10 segundos', value: 10 },
							{ text: 'Cada 30 segundos', value: 30 },
							{ text: 'Cada minuto', value: 60 },
							{ text: 'Cada 5 minutos', value: 300 },
						],
					},
				],
			},
			{
				id: 'inicio-actividad',
				title: 'Actividad',
				icon: 'history',
				badge: true,
				fields: [
					{
						type: 'radio',
						label: 'Mostrar',
						value: 'all',
						options: [
							{ text: 'Toda la actividad', value: 'all' },
							{ text: 'Solo mis acciones', value: 'mine' },
							{ text: 'Solo comentarios', value: 'comments' },
						],
					},
					{ type: 'button', label: 'Ver registro completo', icon: 'open_in_new' },
				],
			},
			{
				id: 'inicio-ayuda',
				title: 'Ayuda',
				icon: 'help',
				description:
					'¿No encuentras algo? Los módulos de la izquierda agrupan contactos, pipeline, marcador, chat, usuarios y reportes. Cada página guarda sus propias opciones de vista.',
				fields: [{ type: 'button', label: 'Abrir documentación', icon: 'menu_book' }],
			},
		],
		nav: [
			{ name: 'Resumen', icon: 'dashboard', to: '/inicio' },
			{ name: 'Actividad reciente', icon: 'history', to: '/inicio/actividad' },
			{ name: 'Anuncios', icon: 'campaign', to: '/inicio/anuncios', chip: '3' },
			{ divider: true },
			{
				name: 'Mis tareas',
				icon: 'task_alt',
				children: [
					{ name: 'Pendientes', icon: 'pending_actions', to: '/inicio/tareas/pendientes' },
					{ name: 'En progreso', icon: 'hourglass_empty', to: '/inicio/tareas/en-progreso' },
					{ name: 'Completadas', icon: 'check_circle', to: '/inicio/tareas/completadas' },
					{ name: 'Vencidas', icon: 'error', to: '/inicio/tareas/vencidas' },
					{ name: 'Delegadas', icon: 'how_to_reg', to: '/inicio/tareas/delegadas' },
				],
			},
			{
				name: 'Agenda',
				icon: 'calendar_month',
				children: [
					{ name: 'Hoy', icon: 'today', to: '/inicio/agenda/hoy' },
					{ name: 'Esta semana', icon: 'date_range', to: '/inicio/agenda/semana' },
					{ name: 'Próximos 30 días', icon: 'event_available', to: '/inicio/agenda/mes' },
					{ name: 'Recordatorios', icon: 'alarm', to: '/inicio/agenda/recordatorios' },
				],
			},
			{
				name: 'Accesos rápidos',
				icon: 'bolt',
				children: [
					{ name: 'Nuevo contacto', icon: 'person_add', to: '/inicio/rapido/contacto' },
					{ name: 'Nueva oportunidad', icon: 'handshake', to: '/inicio/rapido/oportunidad' },
					{ name: 'Nueva llamada', icon: 'call', to: '/inicio/rapido/llamada' },
					{ name: 'Nueva nota', icon: 'note_add', to: '/inicio/rapido/nota' },
				],
			},
			{
				name: 'Indicadores',
				icon: 'speed',
				children: [
					{ name: 'Metas del mes', icon: 'flag', to: '/inicio/indicadores/metas' },
					{ name: 'Ranking del equipo', icon: 'leaderboard', to: '/inicio/indicadores/ranking' },
					{ name: 'Actividad por agente', icon: 'monitoring', to: '/inicio/indicadores/agentes' },
				],
			},
			{ divider: true },
			{ name: 'Notas fijadas', icon: 'sticky_note_2', to: '/inicio/notas' },
			{ name: 'Papelera', icon: 'delete', to: '/inicio/papelera' },
		],
	},
	{
		id: 'contactos',
		name: 'Contactos',
		icon: 'contacts',
		to: '/contactos',
		filterFields: [
			{ text: 'Nombre', value: 'name' },
			{ text: 'Correo electrónico', value: 'email' },
			{ text: 'Teléfono', value: 'phone' },
			{ text: 'Empresa', value: 'company' },
			{ text: 'Etiqueta', value: 'tag' },
			{ text: 'Propietario', value: 'owner' },
			{ text: 'Fecha de alta', value: 'created' },
		],
		actions: [
			{ type: 'search' },
			{
				type: 'button',
				icon: 'bookmark',
				tooltip: 'Crear marcador',
				kind: 'warning',
				behaviour: 'dialog',
				dialogTitle: 'Crear Marcador',
				dialogText: 'Se guardará esta búsqueda, sus filtros y su orden como un marcador en la navegación.',
				confirmLabel: 'Guardar',
			},
			{
				type: 'button',
				icon: 'archive',
				tooltip: 'Archivar',
				behaviour: 'dialog',
				dialogTitle: '¿Archivar los contactos seleccionados?',
				dialogText: 'Los contactos archivados dejan de aparecer en los listados, pero conservan su historial.',
				confirmLabel: 'Archivar',
			},
			{
				type: 'button',
				icon: 'edit',
				tooltip: 'Editar',
				behaviour: 'dialog',
				dialogTitle: 'Editar en lote',
				dialogText: 'Los cambios se aplicarán a todos los contactos seleccionados.',
				confirmLabel: 'Editar',
			},
			{
				type: 'button',
				icon: 'delete',
				tooltip: 'Eliminar',
				kind: 'danger',
				behaviour: 'dialog',
				dialogTitle: '¿Eliminar los contactos seleccionados?',
				dialogText: 'Esta acción no se puede deshacer.',
				confirmLabel: 'Eliminar',
			},
		],
		primary: {
			icon: 'add',
			label: 'Crear contacto',
			tooltip: 'Crear contacto',
			dialogTitle: 'Crear contacto',
			dialogText: 'Se creará un contacto en blanco al que podrás añadir empresa, teléfono y etiquetas.',
			confirmLabel: 'Crear',
		},
		sidebar: [
			{
				id: 'contactos-info',
				title: 'Información',
				icon: 'info',
				close: true,
				description:
					'Aquí se listan todos los contactos del CRM. Filtra por segmento, empresa o etiqueta desde la navegación, y usa la búsqueda para localizar un contacto por nombre, correo o teléfono.',
			},
			{
				id: 'contactos-layout',
				title: 'Opciones de vista',
				icon: 'layers',
				fields: [
					{
						type: 'select',
						label: 'Diseño',
						icon: 'table_rows',
						value: 'tabular',
						options: [
							{ text: 'Tabla', value: 'tabular', icon: 'table_rows' },
							{ text: 'Tarjetas', value: 'cards', icon: 'grid_view' },
							{ text: 'Kanban', value: 'kanban', icon: 'view_kanban' },
							{ text: 'Calendario', value: 'calendar', icon: 'calendar_month' },
						],
					},
					{
						type: 'select',
						label: 'Ordenar por',
						value: 'name',
						options: [
							{ text: 'Nombre', value: 'name' },
							{ text: 'Empresa', value: 'company' },
							{ text: 'Última actividad', value: 'activity' },
							{ text: 'Fecha de alta', value: 'created' },
						],
					},
					{ type: 'checkbox', label: 'Mostrar elementos archivados', value: false },
				],
			},
			{
				id: 'contactos-archivo',
				title: 'Archivo',
				icon: 'archive',
				fields: [
					{
						type: 'radio',
						value: null,
						options: [
							{ text: 'Mostrar elementos activos', value: null },
							{ text: 'Mostrar elementos archivados', value: 'archived' },
							{ text: 'Mostrar todos los elementos', value: 'all' },
						],
					},
				],
			},
			{
				id: 'contactos-refresh',
				title: 'Intervalo de actualización',
				icon: 'sync_disabled',
				fields: [
					{
						type: 'select',
						label: 'Intervalo de actualización',
						value: null,
						options: [
							{ text: 'Sin refresco', value: null },
							{ text: 'Cada 10 segundos', value: 10 },
							{ text: 'Cada 30 segundos', value: 30 },
							{ text: 'Cada minuto', value: 60 },
							{ text: 'Cada 5 minutos', value: 300 },
						],
					},
				],
			},
			{
				id: 'contactos-export',
				title: 'Exportar datos',
				icon: 'import_export',
				fields: [
					{
						type: 'select',
						label: 'Formato',
						value: 'csv',
						options: [
							{ text: 'CSV', value: 'csv' },
							{ text: 'JSON', value: 'json' },
							{ text: 'XML', value: 'xml' },
						],
					},
					{
						type: 'select',
						label: 'Alcance',
						value: 'page',
						options: [
							{ text: 'Esta página', value: 'page' },
							{ text: 'Todos los elementos', value: 'all' },
							{ text: 'Solo la selección', value: 'selection' },
						],
					},
					{ type: 'button', label: 'Exportar elementos', icon: 'download' },
				],
			},
			{
				id: 'contactos-flows',
				title: 'Automatizaciones',
				icon: 'bolt',
				fields: [
					{ type: 'button', label: 'Asignar propietario', icon: 'person_add' },
					{ type: 'button', label: 'Enviar correo de bienvenida', icon: 'mail' },
					{ type: 'button', label: 'Recalcular segmento', icon: 'filter_alt' },
				],
			},
		],
		nav: [
			{ name: 'Todos los contactos', icon: 'groups', to: '/contactos' },
			{ name: 'Añadidos recientemente', icon: 'person_add', to: '/contactos/recientes' },
			{ divider: true },
			{
				name: 'Segmentos',
				icon: 'filter_alt',
				children: [
					{ name: 'Nuevos', icon: 'fiber_new', to: '/contactos/segmentos/nuevos' },
					{ name: 'Activos', icon: 'check_circle', to: '/contactos/segmentos/activos' },
					{ name: 'Inactivos', icon: 'do_not_disturb_on', to: '/contactos/segmentos/inactivos' },
					{ name: 'VIP', icon: 'workspace_premium', to: '/contactos/segmentos/vip' },
					{ name: 'En riesgo', icon: 'warning', to: '/contactos/segmentos/riesgo' },
				],
			},
			{
				name: 'Empresas',
				icon: 'apartment',
				children: [
					{ name: 'Todas', icon: 'domain', to: '/contactos/empresas', table: EMPRESAS },
					{ name: 'Clientes', icon: 'handshake', to: '/contactos/empresas/clientes' },
					{ name: 'Prospectos', icon: 'person_search', to: '/contactos/empresas/prospectos' },
					{ name: 'Socios', icon: 'diversity_3', to: '/contactos/empresas/socios' },
				],
			},
			{
				name: 'Listas',
				icon: 'list_alt',
				children: [
					{ name: 'Mis listas', icon: 'format_list_bulleted', to: '/contactos/listas/mias' },
					{ name: 'Compartidas', icon: 'share', to: '/contactos/listas/compartidas' },
					{ name: 'Dinámicas', icon: 'autorenew', to: '/contactos/listas/dinamicas' },
					{ name: 'Importadas', icon: 'upload_file', to: '/contactos/listas/importadas' },
				],
			},
			{
				name: 'Etiquetas',
				icon: 'label',
				children: [
					{ name: 'Caliente', icon: 'local_fire_department', to: '/contactos/etiquetas/caliente' },
					{ name: 'Tibio', icon: 'thermostat', to: '/contactos/etiquetas/tibio' },
					{ name: 'Frío', icon: 'ac_unit', to: '/contactos/etiquetas/frio' },
					{ name: 'Sin etiqueta', icon: 'label_off', to: '/contactos/etiquetas/sin-etiqueta' },
				],
			},
			{
				name: 'Importar / Exportar',
				icon: 'swap_horiz',
				children: [
					{ name: 'Importar CSV', icon: 'upload', to: '/contactos/datos/importar', view: 'import' },
					{ name: 'Exportar CSV', icon: 'download', to: '/contactos/datos/exportar', view: 'export' },
					{ name: 'Historial', icon: 'history', to: '/contactos/datos/historial', view: 'revisions' },
					{ name: 'Mapeo de campos', icon: 'account_tree', to: '/contactos/datos/mapeo', view: 'fields' },
				],
			},
			{ divider: true },
			{ name: 'Duplicados', icon: 'content_copy', to: '/contactos/duplicados', chip: '12' },
			{ name: 'Papelera', icon: 'delete', to: '/contactos/papelera' },
		],
	},
	{
		id: 'pipeline',
		name: 'Pipeline',
		icon: 'view_kanban',
		to: '/pipeline',
		filterFields: [
			{ text: 'Oportunidad', value: 'name' },
			{ text: 'Etapa', value: 'stage' },
			{ text: 'Importe', value: 'amount' },
			{ text: 'Probabilidad', value: 'probability' },
			{ text: 'Fecha de cierre', value: 'close_date' },
			{ text: 'Propietario', value: 'owner' },
		],
		actions: [
			{ type: 'search' },
			{ type: 'button', icon: 'filter_list', tooltip: 'Filtrar', behaviour: 'toggle' },
			{
				type: 'button',
				icon: 'bookmark',
				tooltip: 'Crear marcador',
				kind: 'warning',
				behaviour: 'dialog',
				dialogTitle: 'Crear Marcador',
				dialogText: 'Se guardará este tablero con sus filtros y su orden como un marcador en la navegación.',
				confirmLabel: 'Guardar',
			},
			{ type: 'button', icon: 'view_column', tooltip: 'Columnas', behaviour: 'sidebar', sectionId: 'pipeline-etapas' },
		],
		primary: {
			icon: 'add',
			label: 'Nueva oportunidad',
			tooltip: 'Crear oportunidad',
			dialogTitle: 'Crear oportunidad',
			dialogText: 'Se creará una oportunidad en la primera etapa del pipeline seleccionado.',
			confirmLabel: 'Crear',
		},
		sidebar: [
			{
				id: 'pipeline-info',
				title: 'Información',
				icon: 'info',
				close: true,
				description:
					'El pipeline muestra las oportunidades por etapa. Arrastra una tarjeta para cambiarla de etapa, o abre una oportunidad para editar su importe, su fecha de cierre y sus productos.',
			},
			{
				id: 'pipeline-layout',
				title: 'Opciones de vista',
				icon: 'layers',
				fields: [
					{
						type: 'select',
						label: 'Diseño',
						icon: 'table_rows',
						value: 'tabular',
						options: [
							{ text: 'Tabla', value: 'tabular', icon: 'table_rows' },
							{ text: 'Tarjetas', value: 'cards', icon: 'grid_view' },
							{ text: 'Kanban', value: 'kanban', icon: 'view_kanban' },
							{ text: 'Calendario', value: 'calendar', icon: 'calendar_month' },
						],
					},
					{
						type: 'select',
						label: 'Ordenar por',
						value: 'name',
						options: [
							{ text: 'Importe', value: 'amount' },
							{ text: 'Fecha de cierre', value: 'close' },
							{ text: 'Probabilidad', value: 'probability' },
							{ text: 'Propietario', value: 'owner' },
						],
					},
					{ type: 'checkbox', label: 'Mostrar elementos archivados', value: false },
				],
			},
			{
				id: 'pipeline-etapas',
				title: 'Etapas',
				icon: 'account_tree',
				fields: [
					{ type: 'checkbox', label: 'Prospección', value: true },
					{ type: 'checkbox', label: 'Calificación', value: true },
					{ type: 'checkbox', label: 'Propuesta', value: true },
					{ type: 'checkbox', label: 'Negociación', value: true },
					{ type: 'checkbox', label: 'Cierre', value: true },
				],
			},
			{
				id: 'pipeline-pronostico',
				title: 'Pronóstico',
				icon: 'trending_up',
				fields: [
					{
						type: 'select',
						label: 'Periodo',
						value: 'month',
						options: [
							{ text: 'Mes actual', value: 'month' },
							{ text: 'Trimestre', value: 'quarter' },
							{ text: 'Año', value: 'year' },
						],
					},
					{
						type: 'radio',
						label: 'Cálculo',
						value: 'weighted',
						options: [
							{ text: 'Ponderado por probabilidad', value: 'weighted' },
							{ text: 'Importe total', value: 'total' },
						],
					},
				],
			},
			{
				id: 'pipeline-export',
				title: 'Exportar datos',
				icon: 'import_export',
				fields: [
					{
						type: 'select',
						label: 'Formato',
						value: 'csv',
						options: [
							{ text: 'CSV', value: 'csv' },
							{ text: 'JSON', value: 'json' },
							{ text: 'XML', value: 'xml' },
						],
					},
					{
						type: 'select',
						label: 'Alcance',
						value: 'page',
						options: [
							{ text: 'Esta página', value: 'page' },
							{ text: 'Todos los elementos', value: 'all' },
							{ text: 'Solo la selección', value: 'selection' },
						],
					},
					{ type: 'button', label: 'Exportar elementos', icon: 'download' },
				],
			},
			{
				id: 'pipeline-flows',
				title: 'Automatizaciones',
				icon: 'bolt',
				fields: [
					{ type: 'button', label: 'Mover a siguiente etapa', icon: 'arrow_forward' },
					{ type: 'button', label: 'Marcar como ganada', icon: 'military_tech' },
					{ type: 'button', label: 'Generar cotización', icon: 'receipt_long' },
				],
			},
		],
		nav: [
			{ name: 'Tablero', icon: 'view_kanban', to: '/pipeline' },
			{ name: 'Calendario', icon: 'calendar_month', to: '/pipeline/calendario' },
			{ divider: true },
			{
				name: 'Oportunidades',
				icon: 'handshake',
				children: [
					{ name: 'Todas', icon: 'inventory_2', to: '/pipeline/oportunidades' },
					{ name: 'Abiertas', icon: 'lock_open', to: '/pipeline/oportunidades/abiertas' },
					{ name: 'Ganadas', icon: 'military_tech', to: '/pipeline/oportunidades/ganadas' },
					{ name: 'Perdidas', icon: 'cancel', to: '/pipeline/oportunidades/perdidas' },
					{ name: 'Estancadas', icon: 'hourglass_disabled', to: '/pipeline/oportunidades/estancadas' },
				],
			},
			{
				name: 'Etapas',
				icon: 'account_tree',
				children: [
					{ name: 'Prospección', icon: 'person_search', to: '/pipeline/etapas/prospeccion' },
					{ name: 'Calificación', icon: 'rule', to: '/pipeline/etapas/calificacion' },
					{ name: 'Propuesta', icon: 'description', to: '/pipeline/etapas/propuesta' },
					{ name: 'Negociación', icon: 'gavel', to: '/pipeline/etapas/negociacion' },
					{ name: 'Cierre', icon: 'flag', to: '/pipeline/etapas/cierre' },
				],
			},
			{
				name: 'Cotizaciones',
				icon: 'receipt_long',
				children: [
					{ name: 'Borradores', icon: 'edit_note', to: '/pipeline/cotizaciones/borradores' },
					{ name: 'Enviadas', icon: 'send', to: '/pipeline/cotizaciones/enviadas' },
					{ name: 'Aceptadas', icon: 'check_circle', to: '/pipeline/cotizaciones/aceptadas' },
					{ name: 'Rechazadas', icon: 'block', to: '/pipeline/cotizaciones/rechazadas' },
				],
			},
			{
				name: 'Pronóstico',
				icon: 'trending_up',
				children: [
					{ name: 'Mes actual', icon: 'calendar_month', to: '/pipeline/pronostico/mes' },
					{ name: 'Trimestre', icon: 'date_range', to: '/pipeline/pronostico/trimestre' },
					{ name: 'Año', icon: 'event', to: '/pipeline/pronostico/anio' },
				],
			},
			{ divider: true },
			{ name: 'Productos', icon: 'inventory', to: '/pipeline/productos' },
			{ name: 'Motivos de pérdida', icon: 'block', to: '/pipeline/motivos' },
		],
	},
	{
		id: 'power-dialer',
		name: 'Power Dialer',
		icon: 'phone_in_talk',
		to: '/power-dialer',
		filterFields: [
			{ text: 'Contacto', value: 'contact' },
			{ text: 'Número', value: 'number' },
			{ text: 'Campaña', value: 'campaign' },
			{ text: 'Disposición', value: 'disposition' },
			{ text: 'Duración', value: 'duration' },
			{ text: 'Agente', value: 'agent' },
		],
		actions: [
			{ type: 'search' },
			{ type: 'button', icon: 'play_arrow', tooltip: 'Reanudar', kind: 'success', behaviour: 'toggle', active: true },
			{ type: 'button', icon: 'pause', tooltip: 'Pausar', kind: 'warning', behaviour: 'toggle' },
			{
				type: 'button',
				icon: 'stop',
				tooltip: 'Detener',
				kind: 'danger',
				behaviour: 'dialog',
				dialogTitle: '¿Detener la marcación?',
				dialogText: 'Se cerrará la sesión del marcador y las llamadas pendientes volverán a la cola.',
				confirmLabel: 'Detener',
			},
			{ type: 'button', icon: 'headset_mic', tooltip: 'Modo escucha', behaviour: 'toggle' },
		],
		primary: {
			icon: 'call',
			label: 'Marcar',
			tooltip: 'Iniciar marcación',
			dialogTitle: 'Iniciar marcación',
			dialogText: 'Se empezará a marcar la lista seleccionada con la configuración actual del marcador.',
			confirmLabel: 'Marcar',
		},
		sidebar: [
			{
				id: 'dialer-info',
				title: 'Información',
				icon: 'info',
				close: true,
				description:
					'El marcador recorre la lista seleccionada llamando de forma automática. Al colgar debes asignar una disposición para que el contacto pase a la siguiente etapa o vuelva a la cola de rellamadas.',
			},
			{
				id: 'dialer-config',
				title: 'Configuración del marcador',
				icon: 'tune',
				fields: [
					{
						type: 'select',
						label: 'Modo',
						value: 'power',
						options: [
							{ text: 'Power (1 a 1)', value: 'power' },
							{ text: 'Predictivo', value: 'predictive' },
							{ text: 'Vista previa', value: 'preview' },
						],
					},
					{
						type: 'select',
						label: 'Número saliente',
						value: 'auto',
						options: [
							{ text: 'Automático por región', value: 'auto' },
							{ text: '+52 55 1234 5678', value: 'mx' },
							{ text: '+1 305 555 0142', value: 'us' },
						],
					},
					{
						type: 'select',
						label: 'Pausa entre llamadas',
						value: 5,
						options: [
							{ text: 'Sin pausa', value: 0 },
							{ text: '5 segundos', value: 5 },
							{ text: '15 segundos', value: 15 },
							{ text: '30 segundos', value: 30 },
						],
					},
					{ type: 'checkbox', label: 'Grabar todas las llamadas', value: true },
				],
			},
			{
				id: 'dialer-cola',
				title: 'Cola de llamadas',
				icon: 'playlist_play',
				badge: 24,
				fields: [
					{
						type: 'radio',
						label: 'Orden de la cola',
						value: 'priority',
						options: [
							{ text: 'Por prioridad', value: 'priority' },
							{ text: 'Por antigüedad', value: 'oldest' },
							{ text: 'Aleatorio', value: 'random' },
						],
					},
					{ type: 'button', label: 'Vaciar cola', icon: 'delete_sweep' },
				],
			},
			{
				id: 'dialer-guion',
				title: 'Guion de llamada',
				icon: 'description',
				description:
					'Buenos días, le llamo de CRM. ¿Tiene un minuto para revisar la propuesta que le enviamos? Confirma el nombre del contacto antes de continuar y registra la disposición al colgar.',
				fields: [{ type: 'button', label: 'Editar guion', icon: 'edit' }],
			},
			{
				id: 'dialer-disposiciones',
				title: 'Disposiciones',
				icon: 'fact_check',
				fields: [
					{
						type: 'radio',
						value: 'interested',
						options: [
							{ text: 'Interesado', value: 'interested' },
							{ text: 'Rellamar', value: 'callback' },
							{ text: 'No contesta', value: 'noanswer' },
							{ text: 'No interesado', value: 'rejected' },
							{ text: 'Número equivocado', value: 'wrong' },
						],
					},
				],
			},
			{
				id: 'dialer-export',
				title: 'Exportar datos',
				icon: 'import_export',
				fields: [
					{
						type: 'select',
						label: 'Formato',
						value: 'csv',
						options: [
							{ text: 'CSV', value: 'csv' },
							{ text: 'JSON', value: 'json' },
							{ text: 'XML', value: 'xml' },
						],
					},
					{
						type: 'select',
						label: 'Alcance',
						value: 'page',
						options: [
							{ text: 'Esta página', value: 'page' },
							{ text: 'Todos los elementos', value: 'all' },
							{ text: 'Solo la selección', value: 'selection' },
						],
					},
					{ type: 'button', label: 'Exportar elementos', icon: 'download' },
				],
			},
		],
		nav: [
			{ name: 'Marcador', icon: 'dialpad', to: '/power-dialer' },
			{ name: 'Monitor en vivo', icon: 'monitoring', to: '/power-dialer/monitor' },
			{ divider: true },
			{
				name: 'Campañas',
				icon: 'campaign',
				children: [
					{ name: 'Activas', icon: 'play_circle', to: '/power-dialer/campanas/activas' },
					{ name: 'Programadas', icon: 'schedule', to: '/power-dialer/campanas/programadas' },
					{ name: 'Pausadas', icon: 'pause_circle', to: '/power-dialer/campanas/pausadas' },
					{ name: 'Finalizadas', icon: 'check_circle', to: '/power-dialer/campanas/finalizadas' },
				],
			},
			{
				name: 'Listas de marcación',
				icon: 'list_alt',
				children: [
					{ name: 'Mis listas', icon: 'format_list_bulleted', to: '/power-dialer/listas/mias' },
					{ name: 'Compartidas', icon: 'share', to: '/power-dialer/listas/compartidas' },
					{ name: 'Rellamadas', icon: 'phone_callback', to: '/power-dialer/listas/rellamadas' },
					{ name: 'No contactados', icon: 'phone_missed', to: '/power-dialer/listas/no-contactados' },
				],
			},
			{
				name: 'Llamadas',
				icon: 'call',
				children: [
					{ name: 'Entrantes', icon: 'call_received', to: '/power-dialer/llamadas/entrantes' },
					{ name: 'Salientes', icon: 'call_made', to: '/power-dialer/llamadas/salientes' },
					{ name: 'Perdidas', icon: 'call_missed', to: '/power-dialer/llamadas/perdidas' },
					{ name: 'En curso', icon: 'ring_volume', to: '/power-dialer/llamadas/en-curso' },
					{ name: 'Transferidas', icon: 'phone_forwarded', to: '/power-dialer/llamadas/transferidas' },
				],
			},
			{
				name: 'Grabaciones',
				icon: 'record_voice_over',
				children: [
					{ name: 'Recientes', icon: 'history', to: '/power-dialer/grabaciones/recientes' },
					{ name: 'Marcadas', icon: 'star', to: '/power-dialer/grabaciones/marcadas' },
					{ name: 'Archivadas', icon: 'archive', to: '/power-dialer/grabaciones/archivadas' },
				],
			},
			{
				name: 'Números',
				icon: 'phone_enabled',
				children: [
					{ name: 'Mis números', icon: 'dialer_sip', to: '/power-dialer/numeros' },
					{ name: 'Comprar número', icon: 'add_shopping_cart', to: '/power-dialer/numeros/comprar' },
					{ name: 'Verificación', icon: 'verified', to: '/power-dialer/numeros/verificacion' },
				],
			},
			{ divider: true },
			{ name: 'Buzón de voz', icon: 'voicemail', to: '/power-dialer/buzon', chip: '5' },
			{ name: 'Guiones', icon: 'description', to: '/power-dialer/guiones' },
			{ name: 'Disposiciones', icon: 'fact_check', to: '/power-dialer/disposiciones' },
		],
	},
	{
		id: 'chat',
		name: 'Chat',
		icon: 'forum',
		to: '/chat',
		filterFields: [
			{ text: 'Contacto', value: 'contact' },
			{ text: 'Canal', value: 'channel' },
			{ text: 'Estado', value: 'status' },
			{ text: 'Etiqueta', value: 'tag' },
			{ text: 'Asignado a', value: 'assignee' },
			{ text: 'Último mensaje', value: 'last_message' },
		],
		actions: [
			{ type: 'search' },
			{
				type: 'button',
				icon: 'label',
				tooltip: 'Etiquetar',
				behaviour: 'dialog',
				dialogTitle: 'Etiquetar conversación',
				dialogText: 'Las etiquetas ayudan a agrupar conversaciones por motivo o campaña.',
				confirmLabel: 'Etiquetar',
			},
			{
				type: 'button',
				icon: 'person_add',
				tooltip: 'Asignar',
				behaviour: 'dialog',
				dialogTitle: 'Asignar conversación',
				dialogText: 'La conversación pasará a la bandeja del agente elegido.',
				confirmLabel: 'Asignar',
			},
			{
				type: 'button',
				icon: 'archive',
				tooltip: 'Archivar',
				behaviour: 'dialog',
				dialogTitle: '¿Archivar la conversación?',
				dialogText: 'Se moverá a archivados y dejará de contar como pendiente.',
				confirmLabel: 'Archivar',
			},
			{
				type: 'button',
				icon: 'block',
				tooltip: 'Marcar como spam',
				kind: 'danger',
				behaviour: 'dialog',
				dialogTitle: '¿Marcar como spam?',
				dialogText: 'Los mensajes futuros de este remitente entrarán directamente en la carpeta de spam.',
				confirmLabel: 'Marcar',
			},
		],
		primary: {
			icon: 'add_comment',
			label: 'Nueva conversación',
			tooltip: 'Iniciar conversación',
			dialogTitle: 'Nueva conversación',
			dialogText: 'Elige el canal y el contacto con el que quieres iniciar la conversación.',
			confirmLabel: 'Iniciar',
		},
		sidebar: [
			{
				id: 'chat-info',
				title: 'Información',
				icon: 'info',
				close: true,
				description:
					'La bandeja reúne los mensajes de todos los canales conectados. Asigna una conversación para que aparezca en tu bandeja y ciérrala cuando el caso quede resuelto.',
			},
			{
				id: 'chat-contacto',
				title: 'Información del contacto',
				icon: 'person',
				description:
					'Cuando abras una conversación verás aquí el contacto, su empresa, su propietario y las oportunidades abiertas asociadas.',
				fields: [{ type: 'button', label: 'Abrir ficha del contacto', icon: 'open_in_new' }],
			},
			{
				id: 'chat-notas',
				title: 'Notas internas',
				icon: 'sticky_note_2',
				description: 'Las notas internas solo las ve el equipo; nunca se envían al contacto.',
				fields: [{ type: 'button', label: 'Añadir nota', icon: 'note_add' }],
			},
			{
				id: 'chat-rapidas',
				title: 'Respuestas rápidas',
				icon: 'bolt',
				fields: [
					{ type: 'button', label: 'Saludo inicial', icon: 'waving_hand' },
					{ type: 'button', label: 'Solicitar datos', icon: 'contact_mail' },
					{ type: 'button', label: 'Cierre de conversación', icon: 'check_circle' },
				],
			},
			{
				id: 'chat-historial',
				title: 'Historial',
				icon: 'history',
				fields: [
					{
						type: 'radio',
						label: 'Mostrar',
						value: 'all',
						options: [
							{ text: 'Todos los canales', value: 'all' },
							{ text: 'Solo este canal', value: 'channel' },
							{ text: 'Solo llamadas', value: 'calls' },
						],
					},
				],
			},
			{
				id: 'chat-flows',
				title: 'Automatizaciones',
				icon: 'smart_toy',
				fields: [
					{ type: 'button', label: 'Derivar al bot', icon: 'smart_toy' },
					{ type: 'button', label: 'Crear oportunidad', icon: 'handshake' },
					{ type: 'button', label: 'Programar recordatorio', icon: 'alarm' },
				],
			},
		],
		nav: [
			{
				name: 'Bandeja',
				icon: 'inbox',
				children: [
					{ name: 'Sin asignar', icon: 'help', to: '/chat/bandeja/sin-asignar', chip: '8' },
					{ name: 'Asignados a mí', icon: 'assignment_ind', to: '/chat/bandeja/mios' },
					{ name: 'Todos', icon: 'all_inbox', to: '/chat/bandeja/todos' },
					{ name: 'Cerrados', icon: 'check_circle', to: '/chat/bandeja/cerrados' },
				],
			},
			{
				name: 'Canales',
				icon: 'hub',
				children: [
					{ name: 'WhatsApp', icon: 'chat', to: '/chat/canales/whatsapp' },
					{ name: 'SMS', icon: 'sms', to: '/chat/canales/sms' },
					{ name: 'Email', icon: 'mail', to: '/chat/canales/email' },
					{ name: 'Web chat', icon: 'chat_bubble', to: '/chat/canales/web' },
					{ name: 'Facebook', icon: 'thumb_up', to: '/chat/canales/facebook' },
				],
			},
			{
				name: 'Bots',
				icon: 'smart_toy',
				children: [
					{ name: 'Flujos', icon: 'account_tree', to: '/chat/bots/flujos' },
					{ name: 'Entrenamiento', icon: 'school', to: '/chat/bots/entrenamiento' },
					{ name: 'Registros', icon: 'receipt_long', to: '/chat/bots/registros' },
				],
			},
			{ divider: true },
			{ name: 'Respuestas rápidas', icon: 'bolt', to: '/chat/respuestas' },
			{ name: 'Etiquetas', icon: 'label', to: '/chat/etiquetas' },
			{ name: 'Archivados', icon: 'archive', to: '/chat/archivados' },
			{ name: 'Spam', icon: 'block', to: '/chat/spam' },
		],
	},
	{
		id: 'usuarios',
		name: 'Usuarios',
		icon: 'group',
		to: '/usuarios',
		filterFields: [
			{ text: 'Nombre', value: 'name' },
			{ text: 'Correo electrónico', value: 'email' },
			{ text: 'Rol', value: 'role' },
			{ text: 'Equipo', value: 'team' },
			{ text: 'Estado', value: 'status' },
			{ text: 'Último acceso', value: 'last_seen' },
		],
		actions: [
			{ type: 'search' },
			{
				type: 'button',
				icon: 'bookmark',
				tooltip: 'Crear marcador',
				kind: 'warning',
				behaviour: 'dialog',
				dialogTitle: 'Crear Marcador',
				dialogText: 'Se guardará este listado de usuarios con sus filtros como un marcador.',
				confirmLabel: 'Guardar',
			},
			{
				type: 'button',
				icon: 'edit',
				tooltip: 'Editar',
				behaviour: 'dialog',
				dialogTitle: 'Editar en lote',
				dialogText: 'Los cambios se aplicarán a todos los usuarios seleccionados.',
				confirmLabel: 'Editar',
			},
			{
				type: 'button',
				icon: 'delete',
				tooltip: 'Eliminar',
				kind: 'danger',
				behaviour: 'dialog',
				dialogTitle: '¿Eliminar los usuarios seleccionados?',
				dialogText: 'Perderán el acceso al panel de inmediato. Esta acción no se puede deshacer.',
				confirmLabel: 'Eliminar',
			},
		],
		primary: {
			icon: 'person_add',
			label: 'Invitar usuarios',
			tooltip: 'Invitar usuarios',
			dialogTitle: 'Invitar usuarios',
			dialogText: 'Se enviará una invitación por correo con el rol que elijas.',
			confirmLabel: 'Invitar',
		},
		sidebar: [
			{
				id: 'usuarios-info',
				title: 'Información',
				icon: 'info',
				close: true,
				description:
					'Los usuarios acceden al panel según su rol. Suspende a un usuario para bloquear su acceso sin borrar su historial de actividad.',
			},
			{
				id: 'usuarios-layout',
				title: 'Opciones de vista',
				icon: 'layers',
				fields: [
					{
						type: 'select',
						label: 'Diseño',
						icon: 'table_rows',
						value: 'tabular',
						options: [
							{ text: 'Tabla', value: 'tabular', icon: 'table_rows' },
							{ text: 'Tarjetas', value: 'cards', icon: 'grid_view' },
							{ text: 'Kanban', value: 'kanban', icon: 'view_kanban' },
							{ text: 'Calendario', value: 'calendar', icon: 'calendar_month' },
						],
					},
					{
						type: 'select',
						label: 'Ordenar por',
						value: 'name',
						options: [
							{ text: 'Nombre', value: 'name' },
							{ text: 'Rol', value: 'role' },
							{ text: 'Último acceso', value: 'lastseen' },
							{ text: 'Fecha de alta', value: 'created' },
						],
					},
					{ type: 'checkbox', label: 'Mostrar elementos archivados', value: false },
				],
			},
			{
				id: 'usuarios-roles',
				title: 'Roles y políticas',
				icon: 'admin_panel_settings',
				fields: [
					{
						type: 'select',
						label: 'Rol',
						value: 'all',
						options: [
							{ text: 'Todos los roles', value: 'all' },
							{ text: 'Administrador', value: 'admin' },
							{ text: 'Supervisor', value: 'supervisor' },
							{ text: 'Agente', value: 'agent' },
						],
					},
					{
						type: 'radio',
						label: 'Estado',
						value: 'active',
						options: [
							{ text: 'Activos', value: 'active' },
							{ text: 'Suspendidos', value: 'suspended' },
							{ text: 'Invitados', value: 'invited' },
						],
					},
				],
			},
			{
				id: 'usuarios-export',
				title: 'Exportar datos',
				icon: 'import_export',
				fields: [
					{
						type: 'select',
						label: 'Formato',
						value: 'csv',
						options: [
							{ text: 'CSV', value: 'csv' },
							{ text: 'JSON', value: 'json' },
							{ text: 'XML', value: 'xml' },
						],
					},
					{
						type: 'select',
						label: 'Alcance',
						value: 'page',
						options: [
							{ text: 'Esta página', value: 'page' },
							{ text: 'Todos los elementos', value: 'all' },
							{ text: 'Solo la selección', value: 'selection' },
						],
					},
					{ type: 'button', label: 'Exportar elementos', icon: 'download' },
				],
			},
			{
				id: 'usuarios-actividad',
				title: 'Actividad',
				icon: 'history',
				fields: [
					{
						type: 'select',
						label: 'Periodo',
						value: '7d',
						options: [
							{ text: 'Últimas 24 horas', value: '24h' },
							{ text: 'Últimos 7 días', value: '7d' },
							{ text: 'Últimos 30 días', value: '30d' },
						],
					},
					{ type: 'button', label: 'Ver registro completo', icon: 'open_in_new' },
				],
			},
		],
		nav: [
			{ name: 'Usuarios activos', icon: 'group', to: '/usuarios' },
			{ name: 'Suspendidos', icon: 'group_off', to: '/usuarios/suspendidos' },
			{ name: 'Invitados', icon: 'person_add', to: '/usuarios/invitados' },
			{ name: 'Todos los usuarios', icon: 'folder_shared', to: '/usuarios/todos' },
			{ divider: true },
			{
				name: 'Equipos',
				icon: 'groups',
				children: [
					{ name: 'Ventas', icon: 'sell', to: '/usuarios/equipos/ventas' },
					{ name: 'Soporte', icon: 'support_agent', to: '/usuarios/equipos/soporte' },
					{ name: 'Marketing', icon: 'campaign', to: '/usuarios/equipos/marketing' },
					{ name: 'Administración', icon: 'business_center', to: '/usuarios/equipos/administracion' },
				],
			},
			{
				name: 'Roles y permisos',
				icon: 'admin_panel_settings',
				children: [
					{ name: 'Roles', icon: 'badge', to: '/usuarios/roles' },
					{ name: 'Políticas', icon: 'policy', to: '/usuarios/politicas' },
					{ name: 'Accesos', icon: 'key', to: '/usuarios/accesos' },
				],
			},
			{
				name: 'Supervisión',
				icon: 'visibility',
				children: [
					{ name: 'Sesiones', icon: 'vpn_key', to: '/usuarios/sesiones' },
					{ name: 'Actividad', icon: 'history', to: '/usuarios/actividad' },
					{ name: 'Auditoría', icon: 'fact_check', to: '/usuarios/auditoria' },
				],
			},
		],
	},
	{
		id: 'reportes',
		name: 'Reportes',
		icon: 'bar_chart',
		to: '/reportes',
		filterFields: [
			{ text: 'Informe', value: 'name' },
			{ text: 'Métrica', value: 'metric' },
			{ text: 'Equipo', value: 'team' },
			{ text: 'Periodo', value: 'period' },
			{ text: 'Creado por', value: 'author' },
		],
		actions: [
			{ type: 'search' },
			{
				type: 'button',
				icon: 'calendar_month',
				tooltip: 'Rango de fechas',
				behaviour: 'sidebar',
				sectionId: 'reportes-filtros',
			},
			{
				type: 'button',
				icon: 'download',
				tooltip: 'Exportar',
				behaviour: 'dialog',
				dialogTitle: 'Exportar informe',
				dialogText: 'Se generará un archivo con los datos y el rango de fechas actuales.',
				confirmLabel: 'Exportar',
			},
			{
				type: 'button',
				icon: 'print',
				tooltip: 'Imprimir',
				behaviour: 'dialog',
				dialogTitle: 'Imprimir informe',
				dialogText: 'Se preparará una versión para impresión con los gráficos del informe.',
				confirmLabel: 'Imprimir',
			},
			{
				type: 'button',
				icon: 'share',
				tooltip: 'Compartir',
				behaviour: 'dialog',
				dialogTitle: 'Compartir informe',
				dialogText: 'Se creará un enlace de solo lectura para compartir este informe con tu equipo.',
				confirmLabel: 'Compartir',
			},
		],
		primary: {
			icon: 'add',
			label: 'Nuevo informe',
			tooltip: 'Crear informe',
			dialogTitle: 'Nuevo informe',
			dialogText: 'Elige la fuente de datos y las métricas que quieres incluir en el informe.',
			confirmLabel: 'Crear',
		},
		sidebar: [
			{
				id: 'reportes-info',
				title: 'Información',
				icon: 'info',
				close: true,
				description:
					'Los informes se calculan sobre el rango de fechas y los filtros seleccionados. Guarda un informe para volver a abrirlo con la misma configuración o prográmalo por correo.',
			},
			{
				id: 'reportes-opciones',
				title: 'Opciones del informe',
				icon: 'tune',
				fields: [
					{
						type: 'select',
						label: 'Visualización',
						icon: 'bar_chart',
						value: 'bar',
						options: [
							{ text: 'Barras', value: 'bar', icon: 'bar_chart' },
							{ text: 'Líneas', value: 'line', icon: 'show_chart' },
							{ text: 'Circular', value: 'pie', icon: 'pie_chart' },
							{ text: 'Tabla', value: 'table', icon: 'table_chart' },
						],
					},
					{
						type: 'select',
						label: 'Agrupar por',
						value: 'week',
						options: [
							{ text: 'Día', value: 'day' },
							{ text: 'Semana', value: 'week' },
							{ text: 'Mes', value: 'month' },
							{ text: 'Agente', value: 'agent' },
						],
					},
					{ type: 'checkbox', label: 'Comparar con el periodo anterior', value: true },
				],
			},
			{
				id: 'reportes-filtros',
				title: 'Filtros',
				icon: 'filter_alt',
				fields: [
					{
						type: 'radio',
						label: 'Rango de fechas',
						value: '30d',
						options: [
							{ text: 'Hoy', value: 'today' },
							{ text: 'Últimos 7 días', value: '7d' },
							{ text: 'Últimos 30 días', value: '30d' },
							{ text: 'Este trimestre', value: 'quarter' },
							{ text: 'Personalizado', value: 'custom' },
						],
					},
					{
						type: 'select',
						label: 'Equipo',
						value: 'all',
						options: [
							{ text: 'Todos los equipos', value: 'all' },
							{ text: 'Ventas', value: 'ventas' },
							{ text: 'Soporte', value: 'soporte' },
							{ text: 'Marketing', value: 'marketing' },
						],
					},
				],
			},
			{
				id: 'reportes-programar',
				title: 'Programar envío',
				icon: 'schedule',
				fields: [
					{
						type: 'select',
						label: 'Frecuencia',
						value: 'weekly',
						options: [
							{ text: 'Sin envío', value: null },
							{ text: 'Diario', value: 'daily' },
							{ text: 'Semanal', value: 'weekly' },
							{ text: 'Mensual', value: 'monthly' },
						],
					},
					{ type: 'checkbox', label: 'Adjuntar CSV', value: true },
					{ type: 'button', label: 'Guardar programación', icon: 'schedule_send' },
				],
			},
			{
				id: 'reportes-export',
				title: 'Exportar datos',
				icon: 'import_export',
				fields: [
					{
						type: 'select',
						label: 'Formato',
						value: 'csv',
						options: [
							{ text: 'CSV', value: 'csv' },
							{ text: 'JSON', value: 'json' },
							{ text: 'XML', value: 'xml' },
						],
					},
					{
						type: 'select',
						label: 'Alcance',
						value: 'page',
						options: [
							{ text: 'Esta página', value: 'page' },
							{ text: 'Todos los elementos', value: 'all' },
							{ text: 'Solo la selección', value: 'selection' },
						],
					},
					{ type: 'button', label: 'Exportar elementos', icon: 'download' },
				],
			},
		],
		nav: [
			{ name: 'Panel general', icon: 'dashboard', to: '/reportes' },
			{ divider: true },
			{
				name: 'Ventas',
				icon: 'payments',
				children: [
					{ name: 'Ingresos', icon: 'attach_money', to: '/reportes/ventas/ingresos' },
					{ name: 'Conversión', icon: 'conversion_path', to: '/reportes/ventas/conversion' },
					{ name: 'Ciclo de venta', icon: 'timeline', to: '/reportes/ventas/ciclo' },
					{ name: 'Ranking', icon: 'leaderboard', to: '/reportes/ventas/ranking' },
				],
			},
			{
				name: 'Llamadas',
				icon: 'call',
				children: [
					{ name: 'Volumen', icon: 'bar_chart', to: '/reportes/llamadas/volumen' },
					{ name: 'Duración', icon: 'timer', to: '/reportes/llamadas/duracion' },
					{ name: 'Contactabilidad', icon: 'contact_phone', to: '/reportes/llamadas/contactabilidad' },
					{ name: 'Por agente', icon: 'support_agent', to: '/reportes/llamadas/agentes' },
				],
			},
			{
				name: 'Chat',
				icon: 'forum',
				children: [
					{ name: 'Tiempo de respuesta', icon: 'timer', to: '/reportes/chat/respuesta' },
					{ name: 'Resolución', icon: 'task_alt', to: '/reportes/chat/resolucion' },
					{ name: 'Satisfacción', icon: 'sentiment_satisfied', to: '/reportes/chat/satisfaccion' },
				],
			},
			{
				name: 'Contactos',
				icon: 'contacts',
				children: [
					{ name: 'Crecimiento', icon: 'show_chart', to: '/reportes/contactos/crecimiento' },
					{ name: 'Origen', icon: 'hub', to: '/reportes/contactos/origen' },
					{ name: 'Segmentos', icon: 'pie_chart', to: '/reportes/contactos/segmentos' },
				],
			},
			{ divider: true },
			{ name: 'Metas', icon: 'flag', to: '/reportes/metas' },
			{ name: 'Informes guardados', icon: 'bookmark', to: '/reportes/guardados' },
			{ name: 'Exportaciones', icon: 'download', to: '/reportes/exportaciones' },
		],
	},
	{
		id: 'configuracion',
		name: 'Configuración',
		icon: 'settings',
		to: '/configuracion',
		filterFields: [
			{ text: 'Ajuste', value: 'setting' },
			{ text: 'Sección', value: 'section' },
			{ text: 'Modificado por', value: 'author' },
			{ text: 'Fecha', value: 'date' },
		],
		actions: [
			{
				type: 'button',
				icon: 'history',
				tooltip: 'Historial de cambios',
				behaviour: 'sidebar',
				sectionId: 'config-revisiones',
			},
			{
				type: 'button',
				icon: 'settings_backup_restore',
				tooltip: 'Restablecer',
				kind: 'danger',
				behaviour: 'dialog',
				dialogTitle: '¿Restablecer los valores por defecto?',
				dialogText: 'Se descartarán los cambios sin guardar de esta pantalla de configuración.',
				confirmLabel: 'Restablecer',
			},
		],
		primary: {
			icon: 'check',
			label: 'Guardar',
			tooltip: 'Guardar cambios',
			dialogTitle: 'Guardar cambios',
			dialogText: 'Los cambios se aplicarán de inmediato para todo el equipo.',
			confirmLabel: 'Guardar',
		},
		sidebar: [
			{
				id: 'config-info',
				title: 'Información',
				icon: 'info',
				close: true,
				description:
					'Desde configuración se define cómo se comporta el CRM para todo el equipo: marca, automatizaciones, telefonía, integraciones, seguridad y datos. Los cambios quedan registrados en las revisiones.',
			},
			{
				id: 'config-ayuda',
				title: 'Ayuda',
				icon: 'help',
				description:
					'Cada apartado de la navegación cubre una parte de la configuración. Si un campo aparece bloqueado, tu rol no tiene permiso para editarlo.',
				fields: [{ type: 'button', label: 'Abrir documentación', icon: 'menu_book' }],
			},
			{
				id: 'config-revisiones',
				title: 'Revisiones',
				icon: 'history',
				fields: [
					{
						type: 'select',
						label: 'Mostrar',
						value: '30d',
						options: [
							{ text: 'Últimos 7 días', value: '7d' },
							{ text: 'Últimos 30 días', value: '30d' },
							{ text: 'Todo el historial', value: 'all' },
						],
					},
					{ type: 'button', label: 'Ver todas las revisiones', icon: 'open_in_new' },
				],
			},
			{
				id: 'config-notas',
				title: 'Notas',
				icon: 'sticky_note_2',
				description: 'Notas internas sobre esta configuración. Solo las ve el equipo de administración.',
				fields: [{ type: 'button', label: 'Añadir nota', icon: 'note_add' }],
			},
		],
		nav: [
			{
				name: 'General',
				icon: 'tune',
				children: [
					{ name: 'Proyecto', icon: 'settings', to: '/configuracion/general/proyecto' },
					{ name: 'Marca', icon: 'palette', to: '/configuracion/general/marca' },
					{ name: 'Idioma y región', icon: 'translate', to: '/configuracion/general/idioma' },
					{ name: 'Horarios', icon: 'schedule', to: '/configuracion/general/horarios' },
				],
			},
			{
				name: 'Personalización',
				icon: 'palette',
				children: [
					{ name: 'Apariencia', icon: 'contrast', to: '/configuracion/personalizacion/apariencia' },
					{ name: 'Temas', icon: 'style', to: '/configuracion/personalizacion/temas' },
					{ name: 'Campos', icon: 'view_column', to: '/configuracion/personalizacion/campos' },
					{ name: 'Vistas', icon: 'grid_view', to: '/configuracion/personalizacion/vistas' },
				],
			},
			{
				name: 'Automatizaciones',
				icon: 'bolt',
				children: [
					{ name: 'Flujos', icon: 'account_tree', to: '/configuracion/automatizaciones/flujos' },
					{ name: 'Disparadores', icon: 'notifications_active', to: '/configuracion/automatizaciones/disparadores' },
					{ name: 'Plantillas de correo', icon: 'mail', to: '/configuracion/automatizaciones/plantillas' },
					{ name: 'Webhooks', icon: 'webhook', to: '/configuracion/automatizaciones/webhooks' },
				],
			},
			{
				name: 'Telefonía',
				icon: 'settings_phone',
				children: [
					{ name: 'Proveedores', icon: 'cloud', to: '/configuracion/telefonia/proveedores' },
					{ name: 'Números', icon: 'dialer_sip', to: '/configuracion/telefonia/numeros' },
					{ name: 'Grabación', icon: 'mic', to: '/configuracion/telefonia/grabacion' },
					{ name: 'Horario de marcación', icon: 'schedule', to: '/configuracion/telefonia/horario' },
				],
			},
			{
				name: 'Integraciones',
				icon: 'api',
				children: [
					{ name: 'Conectores', icon: 'extension', to: '/configuracion/integraciones/conectores' },
					{ name: 'API Keys', icon: 'key', to: '/configuracion/integraciones/api-keys' },
					{ name: 'Webhooks salientes', icon: 'webhook', to: '/configuracion/integraciones/webhooks' },
					{ name: 'Registros', icon: 'terminal', to: '/configuracion/integraciones/registros' },
				],
			},
			{
				name: 'Seguridad',
				icon: 'security',
				children: [
					{ name: 'Autenticación', icon: 'lock', to: '/configuracion/seguridad/autenticacion' },
					{ name: 'Doble factor', icon: 'shield', to: '/configuracion/seguridad/2fa' },
					{ name: 'Sesiones', icon: 'vpn_key', to: '/configuracion/seguridad/sesiones' },
					{ name: 'Auditoría', icon: 'fact_check', to: '/configuracion/seguridad/auditoria' },
				],
			},
			{
				name: 'Datos',
				icon: 'database',
				children: [
					{ name: 'Modelo de datos', icon: 'schema', to: '/configuracion/datos/modelo' },
					{ name: 'Importar', icon: 'upload', to: '/configuracion/datos/importar' },
					{ name: 'Exportar', icon: 'download', to: '/configuracion/datos/exportar' },
					{ name: 'Copias de seguridad', icon: 'backup', to: '/configuracion/datos/backups' },
				],
			},
			{ divider: true },
			{ name: 'Facturación', icon: 'payments', to: '/configuracion/facturacion' },
			{ name: 'Marketplace', icon: 'storefront', to: '/configuracion/marketplace' },
			{ name: 'Registros del sistema', icon: 'terminal', to: '/configuracion/logs' },
		],
	},
];

/** Flat lookup of every navigable page keyed by its path. */
export const PAGES: Record<string, ResolvedPage> = (() => {
	const pages: Record<string, ResolvedPage> = {};

	for (const module of MODULES) {
		for (const entry of module.nav) {
			if (isDivider(entry)) continue;

			if (isGroup(entry)) {
				for (const child of (entry as NavGroup).children) {
					pages[child.to] = {
						module,
						title: child.name,
						icon: child.icon,
						path: child.to,
						table: child.table,
						view: child.view,
					};
				}

				continue;
			}

			const link = entry as NavLink;
			pages[link.to] = {
			module,
			title: link.name,
			icon: link.icon,
			path: link.to,
			table: link.table,
			view: link.view,
		};
		}

		if (!pages[module.to]) {
			pages[module.to] = { module, title: module.name, icon: module.icon, path: module.to };
		}
	}

	return pages;
})();

export const resolvePage = (path: string): ResolvedPage | null => {
	const normalized = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
	return PAGES[normalized] ?? null;
};

export const moduleForPath = (path: string): ModuleDefinition | null => {
	return MODULES.find((module) => path === module.to || path.startsWith(`${module.to}/`)) ?? null;
};
