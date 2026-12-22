import { describe, expect, it } from 'vitest';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { Input } from '@brumaombra/ui-vintage/input';

// Text field with an icon or a unit inside
describe('Input', () => {
	// The room for the icon was only added once the page's JavaScript measured it, so the placeholder loaded under the icon
	it('leaves room for the icon in the HTML of the server', async () => {
		const html = await renderToString(createSSRApp({ render: () => h(Input, null, { prefix: () => h('svg') }) }));
		expect(html).toContain('padding-left:calc(16px + 1.5rem)');
	});

	// A field without an icon keeps its own padding
	it('adds no padding without a prefix', async () => {
		const html = await renderToString(createSSRApp({ render: () => h(Input) }));
		expect(html).not.toContain('padding-left');
	});
});