import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { h } from 'vue';
import { flushPromises } from '@vue/test-utils';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { ResponsiveDialog } from '@brumaombra/ui-vintage/responsive-dialog';

// The dialog renders in a portal, outside the mounted component
const dialog = () => document.querySelector('[data-slot="responsive-dialog"]');
const footer = () => document.querySelector('[data-slot="responsive-dialog-footer"]');

// Screen of the test: a phone, or a larger screen from the md breakpoint up
let isWideScreen = false;
const originalMatchMedia = window.matchMedia;

// Mount an open dialog with a field and a footer button
const mountDialog = props => mountSuspended(ResponsiveDialog, {
	props: { open: true, title: 'Resolve market', description: 'Pick the final outcome.', ...props },
	slots: {
		default: () => h('input', { 'data-test': 'notes' }),
		footer: () => h('button', { 'data-test': 'resolve' }, 'Resolve')
	}
});

// The visible part of the screen, which the keyboard of a phone makes shorter without resizing the page
const stubKeyboard = () => {
	const viewport = Object.assign(new EventTarget(), { height: window.innerHeight, offsetTop: 0, scale: 1 });
	vi.stubGlobal('visualViewport', viewport);

	// Open the keyboard (0 closes it), or move the visible part of the page
	viewport.setKeyboard = async (height, offsetTop = 0) => {
		Object.assign(viewport, { height: window.innerHeight - height, offsetTop });
		viewport.dispatchEvent(new Event('resize'));
		await flushPromises();
	};
	return viewport;
};

// One dialog for every screen: a sheet on phones, a centered dialog or a side panel on larger screens
describe('ResponsiveDialog', () => {
	let wrapper;

	// Answer the media queries of the screen of the test
	beforeEach(() => {
		isWideScreen = false;
		window.matchMedia = query => ({ matches: isWideScreen && query.includes('min-width: 768px'), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
	});

	// Remove the dialog and give the screen back
	afterEach(() => {
		wrapper?.unmount();
		window.matchMedia = originalMatchMedia;
		vi.unstubAllGlobals();
	});

	// On a phone it is a sheet from the bottom, with room for the home bar under its footer
	it('is a sheet on phones', async () => {
		wrapper = await mountDialog();
		expect(dialog().dataset.mode).toBe('sheet');
		expect(dialog().className).toContain('bottom-0');
		expect(footer().className).toContain('env(safe-area-inset-bottom)');
		expect(footer().className).toContain('flex-col');
	});

	// The keyboard of the phone covers the page without resizing it: the sheet used to stay under it, with the field being typed out of sight
	it('sits above the keyboard on phones', async () => {
		const viewport = stubKeyboard();
		wrapper = await mountDialog();
		expect(dialog().style.bottom).toBe('');

		// Open the keyboard: the sheet is above it, no taller than what stays visible (below the status bar), without room for the home bar the keyboard covers
		await viewport.setKeyboard(300);
		expect(dialog().style.bottom).toBe('300px');
		expect(dialog().style.maxHeight).toContain(`${window.innerHeight - 300}px`);
		expect(footer().className).not.toContain('safe-area');

		// Close it: back at the bottom of the screen
		await viewport.setKeyboard(0);
		expect(dialog().style.bottom).toBe('');
		expect(dialog().style.maxHeight).toBe('');
		expect(footer().className).toContain('safe-area');
	});

	// The sheet gets shorter with the keyboard, which can leave the field being typed below the part that shows
	it('keeps the field being typed in view', async () => {
		const viewport = stubKeyboard();
		wrapper = await mountDialog();
		const field = document.querySelector('[data-test="notes"]');
		field.scrollIntoView = vi.fn();
		field.focus();
		await viewport.setKeyboard(300);
		expect(field.scrollIntoView).toHaveBeenCalledWith({ block: 'nearest' });

		// Moving the page with the keyboard open moves the sheet, and doesn't pull the field back
		await viewport.setKeyboard(300, 50);
		expect(dialog().style.bottom).toBe('250px');
		expect(field.scrollIntoView).toHaveBeenCalledTimes(1);
	});

	// A sheet opened with the keyboard already there fits at once, and a closed one follows nothing
	it('only follows the keyboard while it is open', async () => {
		const viewport = stubKeyboard();
		wrapper = await mountDialog({ open: false });
		await viewport.setKeyboard(300);
		await wrapper.setProps({ open: true });
		await flushPromises();
		expect(dialog().style.bottom).toBe('300px');

		// Close it: it lets go of the keyboard
		const removeListener = vi.spyOn(viewport, 'removeEventListener');
		await wrapper.setProps({ open: false });
		expect(removeListener.mock.calls.map(([name]) => name)).toEqual(['resize', 'scroll']);
	});

	// The browser already brings a field of a centered dialog or a panel into view: they stay where they are
	it('leaves the other shapes where they are', async () => {
		isWideScreen = true;
		const viewport = stubKeyboard();
		wrapper = await mountDialog();
		await viewport.setKeyboard(300);
		expect(dialog().style.bottom).toBe('');
	});

	// On a larger screen it is a centered dialog by default, of the size asked, with the buttons on the right
	it('is a centered dialog on larger screens', async () => {
		isWideScreen = true;
		wrapper = await mountDialog({ size: 'md' });
		expect(dialog().dataset.mode).toBe('dialog');
		expect(dialog().className).toContain('sm:max-w-md');
		expect(footer().className).toContain('flex-row-reverse'); // The main action, first in the slot, ends up rightmost
		expect(footer().className).not.toContain('safe-area');
	});

	// Long content can ask for a panel on the right instead
	it('is a side panel on larger screens when asked', async () => {
		isWideScreen = true;
		wrapper = await mountDialog({ desktop: 'panel' });
		expect(dialog().dataset.mode).toBe('panel');
		expect(dialog().className).toContain('right-0');
	});

	// The title names the dialog and the description describes it
	it('links the title and the description', async () => {
		wrapper = await mountDialog();
		const title = document.getElementById(dialog().getAttribute('aria-labelledby'));
		const description = document.getElementById(dialog().getAttribute('aria-describedby'));
		expect(title.textContent).toBe('Resolve market');
		expect(description.textContent).toBe('Pick the final outcome.');
	});

	// Without a description it describes nothing (no link to a missing element)
	it('describes nothing without a description', async () => {
		wrapper = await mountDialog({ description: '' });
		expect(dialog().hasAttribute('aria-describedby')).toBe(false);
	});

	// A hidden description is still read by screen readers
	it('hides the description from sight only', async () => {
		wrapper = await mountDialog({ hideDescription: true });
		expect(document.querySelector('[data-slot="responsive-dialog-description"]').className).toBe('sr-only');
	});

	// The focus goes to the dialog, not to its first field (on phones the keyboard would cover it)
	it('focuses the dialog, not its first field', async () => {
		wrapper = await mountDialog();
		await flushPromises();
		expect(document.activeElement).toBe(dialog());
	});

	// The close button closes it
	it('closes with the close button', async () => {
		wrapper = await mountDialog();
		dialog().querySelector('[aria-label="Close"]').click();
		await flushPromises();
		expect(wrapper.emitted('update:open')).toEqual([[false]]);
	});

	// No footer slot, no footer
	it('leaves the footer out when there is nothing in it', async () => {
		wrapper = await mountSuspended(ResponsiveDialog, { props: { open: true, title: 'Holders' }, slots: { default: () => 'List' } });
		expect(footer()).toBeNull();
	});
});