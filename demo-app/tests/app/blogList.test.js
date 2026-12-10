import { describe, expect, it } from 'vitest';
import { h } from 'vue';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { BlogList, BlogListItem } from '@brumaombra/ui-vintage/content';

// Article list: plain strings or rich items written in its slot (Markdown lists), with the marker of the list
describe('BlogList and BlogListItem', () => {
	// Plain strings render one item each, with the default checkmarks
	it('renders the items given as strings', async () => {
		const wrapper = await mountSuspended(BlogList, { props: { items: ['First', 'Second'] } });
		expect(wrapper.find('ul').exists()).toBe(true);
		expect(wrapper.findAll('li')).toHaveLength(2);
		expect(wrapper.findAll('svg')).toHaveLength(2); // The checkmarks
	});

	// Items in the slot keep their rich content and take the marker of the list
	it('renders rich items from the slot with the marker of the list', async () => {
		const wrapper = await mountSuspended(BlogList, {
			props: { variant: 'circle' },
			slots: { default: () => [h(BlogListItem, () => [h('strong', 'Bold'), ' text']), h(BlogListItem, () => h('a', { href: '/x' }, 'A link'))] }
		});
		expect(wrapper.findAll('li')).toHaveLength(2);
		expect(wrapper.find('li strong').text()).toBe('Bold');
		expect(wrapper.find('li a').attributes('href')).toBe('/x');
		expect(wrapper.findAll('svg')).toHaveLength(0); // Dots, not icons
	});

	// A numbered list is an ordered list
	it('renders a numbered list as an ordered list', async () => {
		const wrapper = await mountSuspended(BlogList, { props: { items: ['One', 'Two'], variant: 'numbered' } });
		expect(wrapper.find('ol').exists()).toBe(true);
		expect(wrapper.find('ul').exists()).toBe(false);
	});
});
