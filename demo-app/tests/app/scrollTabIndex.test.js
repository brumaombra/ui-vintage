import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { nextTick } from 'vue';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { BlogTable, CodeBlock, Terminal } from '@brumaombra/ui-vintage/content';
import { DataTable } from '@brumaombra/ui-vintage/data-table';

// The boxes that scroll sideways when their content is too wide
const SCROLLING_BOXES = [
	{ name: 'BlogTable', component: BlogTable, props: { headers: ['Field'], rows: [['Question']] }, selector: '[data-slot="table-container"]' },
	{ name: 'DataTable', component: DataTable, props: { columns: [{ key: 'name', label: 'Name' }], rows: [{ id: 1, name: 'Ada' }] }, selector: '[data-slot="data-table"]' },
	{ name: 'Terminal', component: Terminal, props: { commands: ['npm install'] }, selector: 'pre' },
	{ name: 'CodeBlock', component: CodeBlock, props: { code: 'plain words', language: 'text' }, selector: '.code-block-content' },
	{ name: 'highlighted CodeBlock', component: CodeBlock, props: { code: 'const a = 1;', language: 'js' }, selector: '.uv-code-block-content' }
];

// Boxes that scroll: the keyboard reaches them, and only them
describe('useScrollTabIndex', () => {
	let contentWidth;
	let observers;

	// Tell the components the layout changed, like the browser does when a box or its content changes size
	const resize = async width => {
		contentWidth = width;
		observers.forEach(callback => callback([{ contentRect: {} }]));
		await nextTick();
	};

	// Give every element a 300px box and a content of the chosen width (the simulated browser has no layout)
	beforeEach(() => {
		contentWidth = 300;
		observers = new Set();
		vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => 300);
		vi.spyOn(HTMLElement.prototype, 'scrollWidth', 'get').mockImplementation(() => contentWidth);
		vi.stubGlobal('ResizeObserver', class {
			constructor(callback) {
				this.callback = callback;
			}

			observe() {
				observers.add(this.callback);
			}

			unobserve() {}

			disconnect() {
				observers.delete(this.callback);
			}
		});
	});

	// Give the simulated browser its own layout back
	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
	});

	// On phones, the wide tables, commands and code of the posts could only be scrolled by touch in Safari
	it.each(SCROLLING_BOXES)('makes a $name a tab stop only while its content overflows', async ({ component, props, selector }) => {
		const wrapper = await mountSuspended(component, { props });
		await vi.waitFor(() => expect(wrapper.find(selector).exists()).toBe(true), { timeout: 10000 });

		// Expect no stop while everything fits, or when a rounded width is one pixel off
		for (const width of [300, 301]) {
			await resize(width);
			expect(wrapper.find(selector).attributes('tabindex')).toBeUndefined();
		}

		// Expect a stop once the content is wider than the box, and a single one
		await resize(500);
		expect(wrapper.find(selector).attributes('tabindex')).toBe('0');
		expect(wrapper.findAll('[tabindex="0"]')).toHaveLength(1);

		// Expect a visible focus mark ("outline-none" next to it hid the outline)
		expect(wrapper.find(selector).classes()).toContain('focus-visible:outline-2');
		expect(wrapper.find(selector).classes()).not.toContain('outline-none');

		// Expect it to go away when the box gets enough room (a phone turned sideways)
		await resize(300);
		expect(wrapper.find(selector).attributes('tabindex')).toBeUndefined();
		wrapper.unmount();
	});
});