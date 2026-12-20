import { defineConfig } from 'vitepress';

export default defineConfig({
	lang: 'es',
	title: 'KryptoPass Docs',
	description: 'Guías de instalación, uso y seguridad de KryptoPass.',
	cleanUrls: true,
	appearance: true,
	head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }]],
	themeConfig: {
		logo: '/logo.svg',
		siteTitle: 'KryptoPass Docs',
		nav: [
			{ text: 'Guía', link: '/guia/inicio', activeMatch: '/guia/' },
			{ text: 'Seguridad', link: '/seguridad/modelo', activeMatch: '/seguridad/' },
			{ text: 'Android', link: '/dispositivos/android', activeMatch: '/dispositivos/' },
			{
				text: 'KryptoPass.org',
				link: 'https://kryptopass.org/',
			},
		],
		sidebar: {
			'/guia/': [
				{
					text: 'Guía',
					items: [
						{ text: 'Primeros pasos', link: '/guia/inicio' },
						{ text: 'Instalación', link: '/guia/instalacion' },
						{ text: 'Importar datos', link: '/guia/importar' },
					],
				},
			],
			'/seguridad/': [
				{
					text: 'Seguridad',
					items: [{ text: 'Cómo protege tus datos', link: '/seguridad/modelo' }],
				},
			],
			'/dispositivos/': [
				{
					text: 'Dispositivos',
					items: [{ text: 'KryptoPass en Android', link: '/dispositivos/android' }],
				},
			],
			'/desarrollo/': [
				{
					text: 'Desarrollo',
					items: [{ text: 'Repositorios', link: '/desarrollo/repositorios' }],
				},
			],
		},
		socialLinks: [{ icon: 'github', link: 'https://github.com/KryptoPass' }],
		docFooter: { prev: 'Anterior', next: 'Siguiente' },
		outline: { level: [2, 3], label: 'En esta página' },
		darkModeSwitchLabel: 'Apariencia',
		sidebarMenuLabel: 'Menú',
		returnToTopLabel: 'Volver arriba',
		editLink: {
			pattern: 'https://github.com/KryptoPass/kryptopass-docs/edit/main/docs/:path',
			text: 'Editar esta página en GitHub',
		},
		footer: {
			message: 'KryptoPass es software libre con licencia GPL-3.0-or-later.',
			copyright: 'KryptoPass contributors',
		},
	},
});
