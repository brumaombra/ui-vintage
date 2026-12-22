import { afterEach, describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { flushPromises } from '@vue/test-utils';
import { GlossaryTerm } from '@brumaombra/ui-vintage/glossary-term';

// The card opens in a portal, outside the mounted component
const card = () => document.querySelector('[data-slot="glossary-term-content"]');

// Words of a text that open a card with their definition
describe('GlossaryTerm', () => {
	let wrapper;

	// Mount a term inside a text
	const mountTerm = async (props = {}) => {
		wrapper = await mountSuspended(GlossaryTerm, {
			props: { term: 'Compound interest', definition: 'Interest on the interest.', ...props },
			slots: { default: () => 'compounding' },
			attachTo: document.body
		});
	};

	// Unmount the term with its card
	afterEach(() => {
		wrapper?.unmount();
	});

	// Crawlers and readers without JavaScript follow the words to the page of the term
	it('is a real link to the page of the term', async () => {
		await mountTerm({ to: '/glossary/compound-interest' });

		// Expect a link with the words of the text (without the button type of the trigger), and no card yet
		const link = wrapper.find('a');
		expect(link.attributes('href')).toBe('/glossary/compound-interest');
		expect(link.attributes('type')).toBeUndefined();
		expect(link.text()).toBe('compounding');
		expect(card()).toBeNull();
	});

	// A plain click used to be able to leave the page before the definition was read
	it('opens the card instead of the page on a plain click', async () => {
		await mountTerm({ to: '/glossary/compound-interest' });

		// Click the words
		const click = new MouseEvent('click', { bubbles: true, cancelable: true });
		wrapper.find('a').element.dispatchEvent(click);
		await flushPromises();

		// Expect the reader still on the page, with the definition and the way to the page of the term
		expect(click.defaultPrevented).toBe(true);
		expect(card().getAttribute('aria-label')).toBe('Compound interest');
		expect(card().textContent).toContain('Interest on the interest.');
		expect(card().querySelector('a').getAttribute('href')).toBe('/glossary/compound-interest');
		expect(card().querySelector('a').textContent).toContain('Read more');
	});

	// With a modifier key the browser opens the page of the term in a new tab
	it('leaves a click with a modifier key to the browser', async () => {
		await mountTerm({ to: '/glossary/compound-interest' });

		// Click with the control key
		const click = new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey: true });
		wrapper.find('a').element.dispatchEvent(click);
		await flushPromises();

		// Expect the click left to the browser, and no card on the page the reader left behind
		expect(click.defaultPrevented).toBe(false);
		expect(card()).toBeNull();
	});

	// An app without glossary pages shows the definition alone
	it('is a button that only opens the card without a page', async () => {
		await mountTerm();

		// Open the card
		expect(wrapper.find('a').exists()).toBe(false);
		await wrapper.find('button').trigger('click');

		// Expect the definition, and nowhere to go
		expect(card().textContent).toContain('Interest on the interest.');
		expect(card().querySelector('a')).toBeNull();
	});
});