import { afterEach, describe, expect, it } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { filterGlossaryTerms, GlossaryFactSection, GlossaryIndexPage, GlossaryTermPage } from '@brumaombra/ui-vintage/glossary';
import { h } from 'vue';

// The terms of the glossary, as the app reads them from its content
const TERMS = [
	{ path: '/glossary/etf', term: 'ETF', definition: 'A fund that trades on a stock exchange like a share.', aliases: ['exchange-traded fund'] },
	{ path: '/glossary/inflation', term: 'Inflation', definition: 'A general rise in prices over time.' },
	{ path: '/glossary/50-30-20-rule', term: '50/30/20 rule', definition: 'A budget in three parts.' }
];

// Clear the page and its history entry after each test
afterEach(() => {
	document.body.innerHTML = '';
	window.history.replaceState(null, '');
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

	// "wifi", "tie breaker" and "sp 500" found nothing, because the glossary writes them in another way
	it('finds a term however the reader spells it', () => {
		// Search a glossary whose names and definitions have hyphens, apostrophes and symbols
		const terms = [
			{ path: '/glossary/sp-500', term: 'S&P 500', definition: 'An index of 500 large companies.' },
			{ path: '/glossary/tiebreaker', term: 'Tiebreaker', definition: 'The rule that decides between equal scores.' },
			{ path: '/glossary/pick-em', term: 'Pick \'em', definition: 'A pool where you pick every winner.' },
			{ path: '/glossary/access-point', term: 'Access point', definition: 'A device that opens a Wi-Fi network to take part in.' },
			{ path: '/glossary/expense-ratio', term: 'Expense ratio', definition: 'What a fund costs each year.' }
		];
		const search = query => filterGlossaryTerms({ terms, query }).map(term => term.term);

		// Expect the term with each spelling
		for (const query of ['sp 500', 'S&P', 'sp500']) expect(search(query)).toEqual(['S&P 500']);
		for (const query of ['tie breaker', 'tiebreaker']) expect(search(query)).toEqual(['Tiebreaker']);
		for (const query of ['pickem', 'pick em', 'Pick ’em']) expect(search(query)).toEqual(['Pick \'em']);
		for (const query of ['wifi', 'wi fi', 'Wi-Fi']) expect(search(query)).toEqual(['Access point']);

		// Expect no word made of the pieces of two others ("to take"), and a symbol to count when it is typed ("p/e" isn't in "Expense")
		expect(search('ota')).toEqual([]);
		expect(search('p/e')).toEqual([]);
	});

	// The search was gone after a visit to a term
	it('keeps the search for the reader who comes back from a term', async () => {
		// Search and open a term
		const wrapper = await mountSuspended(GlossaryIndexPage, { props: { title: 'Money words', terms: TERMS } });
		await wrapper.find('input[type="search"]').setValue('inflat');
		await wrapper.find('#letter-I a').trigger('click');
		expect(window.history.state.uvGlossarySearch).toBe('inflat');
		wrapper.unmount();

		// Come back: expect the same search and the same terms
		window.history.replaceState({ uvGlossarySearch: 'inflat' }, '');
		const nextWrapper = await mountSuspended(GlossaryIndexPage, { props: { title: 'Money words', terms: TERMS } });
		await flushPromises();
		expect(nextWrapper.find('input[type="search"]').element.value).toBe('inflat');
		expect(nextWrapper.find('[role="status"]').text()).toBe('1 term');
	});

	// Screen readers read twenty letters that led nowhere
	it('hides the letters without terms from screen readers', async () => {
		const wrapper = await mountSuspended(GlossaryIndexPage, { props: { title: 'Money words', terms: TERMS } });
		const letters = wrapper.findAll('nav[aria-label="Jump to a letter"] > *');
		for (const letter of letters) expect(letter.attributes('aria-hidden')).toBe(letter.element.tagName === 'A' ? undefined : 'true');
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
		expect(wrapper.findAll('h2').map(heading => heading.text())).toEqual(['Worked example', 'Related terms', 'Sources', 'Guides that use this term']);
		expect(wrapper.find('a[href="/glossary/index-fund"]').text()).toBe('Index fund');
		expect(wrapper.find('a[href="/blog/etf-vs-index-fund"]').text()).toContain('ETF vs index fund');
		expect(wrapper.find('a[href="https://www.investor.gov/etf"]').attributes('target')).toBe('_blank');
	});

	// A common term listed every post as a big card: 35 of them were 22 phone screens
	it('shows the first posts, and all of them with the button', async () => {
		// Mount a term used by eight posts
		const posts = Array.from({ length: 8 }, (_, index) => ({ path: `/blog/post-${index + 1}`, title: `Post ${index + 1}` }));
		const wrapper = await mountSuspended(GlossaryTermPage, { props: { entry, posts }, attachTo: document.body });
		const links = wrapper.findAll('a[href^="/blog/post-"]');
		const countVisiblePosts = () => links.filter(link => link.element.closest('li').style.display !== 'none').length;

		// Expect every link on the page for the crawlers, but only the first six visible
		expect(links).toHaveLength(8);
		expect(countVisiblePosts()).toBe(6);

		// Show all the posts
		await wrapper.findAll('button').find(button => button.text() === 'Show all 8 guides').trigger('click');
		await flushPromises();

		// Expect every post, no button left, and the focus on the first new post
		expect(countVisiblePosts()).toBe(8);
		expect(wrapper.text()).not.toContain('Show all');
		expect(document.activeElement.getAttribute('href')).toBe('/blog/post-7');
	});

	// The list closed again after a visit to one of its posts
	it('keeps the list open for the reader who comes back from a post', async () => {
		window.history.replaceState({ uvGlossaryPostsExpanded: true }, '');
		const posts = Array.from({ length: 8 }, (_, index) => ({ path: `/blog/post-${index + 1}`, title: `Post ${index + 1}` }));
		const wrapper = await mountSuspended(GlossaryTermPage, { props: { entry, posts } });
		await flushPromises();
		expect(wrapper.text()).not.toContain('Show all');
	});

	// A few posts need no button
	it('shows no button when every post is already visible', async () => {
		const posts = Array.from({ length: 6 }, (_, index) => ({ path: `/blog/post-${index + 1}`, title: `Post ${index + 1}` }));
		const wrapper = await mountSuspended(GlossaryTermPage, { props: { entry, posts } });
		expect(wrapper.text()).not.toContain('Show all');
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