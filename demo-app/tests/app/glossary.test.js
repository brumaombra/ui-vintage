import { afterEach, describe, expect, it } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { GlossaryFactSection, GlossaryIndexPage, GlossaryTermPage } from '@brumaombra/ui-vintage/glossary';
import { h } from 'vue';

// The terms of the glossary, as the app reads them from its content
const TERMS = [
	{ path: '/glossary/etf', term: 'ETF', definition: 'A fund that trades on a stock exchange like a share.', aliases: ['exchange-traded fund'] },
	{ path: '/glossary/inflation', term: 'Inflation', definition: 'A general rise in prices over time.' },
	{ path: '/glossary/50-30-20-rule', term: '50/30/20 rule', definition: 'A budget in three parts.' }
];

// Clear the page after each test
afterEach(() => {
	document.body.innerHTML = '';
});

// The A-Z index of the glossary, with its search
describe('GlossaryIndexPage', () => {
	// Every term is listed under its letter, and links to its page
	it('lists the terms under their letters', async () => {
		const wrapper = await mountSuspended(GlossaryIndexPage, { props: { title: 'Money words', terms: TERMS } });
		expect(wrapper.find('h1').text()).toBe('Money words');
		expect(wrapper.find('#letter-E').text()).toContain('ETF');
		expect(wrapper.find('#letter-I a').attributes('href')).toBe('/glossary/inflation');
	});

	// The terms that start with a digit had a section, but no tile to reach it
	it('links every group from the letters', async () => {
		const wrapper = await mountSuspended(GlossaryIndexPage, { props: { title: 'Money words', terms: TERMS } });
		const letterLinks = wrapper.findAll('nav[aria-label="Jump to a letter"] a').map(link => link.attributes('href'));
		expect(letterLinks).toEqual(['#letter-0-9', '#letter-E', '#letter-I']);
		for (const href of letterLinks) expect(wrapper.find(`[id="${href.slice(1)}"]`).exists()).toBe(true);
	});

	// The live region was added together with its first count, so screen readers stayed silent on the first search
	it('keeps the results count in a live region that is always on the page', async () => {
		// Mount the page and read the live region before any search
		const wrapper = await mountSuspended(GlossaryIndexPage, { props: { title: 'Money words', terms: TERMS } });
		expect(wrapper.find('[role="status"]').text()).toBe('');

		// Expect the count in the same live region, and only the matching term
		await wrapper.find('input[type="search"]').setValue('inflat');
		expect(wrapper.find('[role="status"]').text()).toBe('1 term');
		expect(wrapper.text()).not.toContain('ETF');

		// Expect the plural, and the message of a search without results
		await wrapper.find('input[type="search"]').setValue('a');
		expect(wrapper.find('[role="status"]').text()).toBe('3 terms');
		await wrapper.find('input[type="search"]').setValue('zzz');
		expect(wrapper.text()).toContain('No term matches "zzz".');
	});

	// The clear button disappeared with the search and the keyboard focus fell back to the top of the page
	it('gives the focus back to the search after clearing it', async () => {
		// Mount the page in the document and search
		const wrapper = await mountSuspended(GlossaryIndexPage, { props: { title: 'Money words', terms: TERMS }, attachTo: document.body });
		const input = wrapper.find('input[type="search"]');
		await input.setValue('etf');

		// Clear the search
		await wrapper.findAll('button').find(button => button.text().includes('Clear the search')).trigger('click');
		await flushPromises();

		// Expect every term back, and the focus in the search input
		expect(input.element.value).toBe('');
		expect(wrapper.text()).toContain('Inflation');
		expect(document.activeElement).toBe(input.element);
	});
});

// The page of a term
describe('GlossaryTermPage', () => {
	const entry = { term: 'ETF', definition: 'A fund that trades like a share.', example: 'You buy one share for $100.', sources: [{ title: 'Investor.gov', url: 'https://www.investor.gov/etf' }] };

	// The term with everything around it
	it('shows the definition, the example, the related terms, the posts and the sources', async () => {
		const wrapper = await mountSuspended(GlossaryTermPage, {
			props: { entry, relatedTerms: [{ path: '/glossary/index-fund', term: 'Index fund' }], posts: [{ path: '/blog/etf-vs-index-fund', title: 'ETF vs index fund' }], exampleTitle: 'Worked example' }
		});
		expect(wrapper.find('h1').text()).toBe('ETF');
		expect(wrapper.find('[role="region"]').text()).toContain(entry.definition);
		expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual(['Worked example', 'Guides that use this term', 'Related terms', 'Sources']);
		expect(wrapper.find('a[href="/glossary/index-fund"]').text()).toBe('Index fund');
		expect(wrapper.find('a[href="/blog/etf-vs-index-fund"]').text()).toContain('ETF vs index fund');
		expect(wrapper.find('a[href="https://www.investor.gov/etf"]').attributes('target')).toBe('_blank');
	});

	// A term with only its definition shows no empty sections
	it('leaves out what the term does not have', async () => {
		const wrapper = await mountSuspended(GlossaryTermPage, { props: { entry: { term: 'ETF', definition: 'A fund.' } } });
		expect(wrapper.findAll('h2')).toHaveLength(0);
		expect(wrapper.find('aside').exists()).toBe(false);
	});

	// The app adds its own content: a video under the title, and sections in the card around the related terms
	it('renders the content of the app in its slots', async () => {
		const wrapper = await mountSuspended(GlossaryTermPage, {
			props: { entry, relatedTerms: [{ path: '/glossary/index-fund', term: 'Index fund' }] },
			slots: {
				'media': () => h('p', { id: 'video' }, 'Video'),
				'facts-start': () => h(GlossaryFactSection, { title: 'US and Europe' }, () => 'Names'),
				'facts': () => h(GlossaryFactSection, { title: 'Calculators', links: [{ to: '/tools/fees', label: 'Fees' }] })
			}
		});
		expect(wrapper.find('article #video').exists()).toBe(true);
		expect(wrapper.findAll('aside h2').map(heading => heading.text())).toEqual(['US and Europe', 'Related terms', 'Calculators', 'Sources']);
		expect(wrapper.find('aside a[href="/tools/fees"]').text()).toBe('Fees');
	});
});