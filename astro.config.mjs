import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import remarkMermaid from './src/plugins/remark-mermaid.mjs';

export default defineConfig({
	site: process.env.DOCS_URL ?? 'https://docs.flixer.dev',
	base: process.env.DOCS_BASE_URL ?? '/',
	trailingSlash: 'never',
	vite: {
		optimizeDeps: {
			exclude: ['mermaid'],
		},
	},
	markdown: {
		remarkPlugins: [remarkMermaid],
	},
	integrations: [
		starlight({
			title: 'Flixer',
			description: 'Install, run, and understand Flixer',
			favicon: '/img/favicon.png',
			logo: {
				src: './src/assets/logo.svg',
				alt: 'Flixer',
			},
			customCss: ['./src/styles/custom.css'],
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 4 },
			components: {
				Header: './src/components/Header.astro',
				PageFrame: './src/components/PageFrame.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				Footer: './src/components/Footer.astro',
			},
			sidebar: [
				{
					label: 'Getting started',
					collapsed: false,
					autogenerate: { directory: 'getting-started' },
				},
				{
					label: 'Flixer ecosystem',
					slug: 'ecosystem',
				},
				{
					label: 'Architecture',
					collapsed: true,
					autogenerate: { directory: 'architecture', collapsed: true },
				},
				{
					label: 'Flixer backend',
					collapsed: true,
					autogenerate: { directory: 'flixer', collapsed: true },
				},
				{
					label: 'Flixer Web',
					collapsed: true,
					autogenerate: { directory: 'flixer-web', collapsed: true },
				},
				{
					label: 'Flixer Streamer',
					collapsed: true,
					autogenerate: { directory: 'flixer-streamer', collapsed: true },
				},
				{
					label: 'Flixer Indexer',
					collapsed: true,
					autogenerate: { directory: 'flixer-indexer', collapsed: true },
				},
				{
					label: 'Flixer AI',
					collapsed: true,
					autogenerate: { directory: 'flixer-ai', collapsed: true },
				},
				{
					label: 'Flixer Logger',
					collapsed: true,
					autogenerate: { directory: 'flixer-logger', collapsed: true },
				},
				{
					label: 'Flixer Plugins',
					collapsed: true,
					autogenerate: { directory: 'flixer-plugins', collapsed: true },
				},
				{
					label: 'Operations',
					collapsed: false,
					autogenerate: { directory: 'operations' },
				},
				{
					label: 'Reference',
					collapsed: true,
					autogenerate: { directory: 'reference', collapsed: true },
				},
			],
		}),
	],
});
