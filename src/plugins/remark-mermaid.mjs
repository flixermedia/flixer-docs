import { visit } from 'unist-util-visit';

/**
 * Remark plugin that transforms ```mermaid fenced code blocks into raw HTML
 * containers so Expressive Code does not process them and client-side Mermaid
 * can render and re-render them on theme changes.
 */
export default function remarkMermaid() {
	return (tree) => {
		visit(tree, 'code', (node, index, parent) => {
			if (node.lang !== 'mermaid' || !parent || typeof index !== 'number') return;

			const escaped = node.value
				.replace(/&/g, '&amp;')
				.replace(/</g, '&lt;')
				.replace(/>/g, '&gt;');
			const encoded = encodeURIComponent(node.value);

			parent.children[index] = {
				type: 'html',
				value: `<div class="mermaid-wrapper"><pre class="mermaid" data-mermaid="${encoded}">${escaped}</pre></div>`,
			};
		});
	};
}

