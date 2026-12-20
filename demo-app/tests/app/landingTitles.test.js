import { afterEach, describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { GridSpotlight } from '@brumaombra/ui-vintage/grid-spotlight';
import { LandingSectionHeader } from '@brumaombra/ui-vintage/landing-section-header';
import { RevealTitle } from '@brumaombra/ui-vintage/reveal-title';

// Page title whose words appear one after the other, the last ones highlighted (moved here from the apps, where it was copied)
describe('RevealTitle', () => {
	// The highlighted words, as one block at the end
	it('highlights the last words of the title', async () => {
		const wrapper = await mountSuspended(RevealTitle, { props: { title: 'Free calculators for your money', highlightCount: 2 } });
		expect(wrapper.find('h1').exists()).toBe(true);
		expect(wrapper.find('[data-slot="title-highlight"]').text()).toBe('your money');
		expect(wrapper.findAll('span.reveal-title__word:not([data-slot])').map(word => word.text())).toEqual(['Free', 'calculators', 'for']);
	});

	// The underline draws itself after the last word appears
	it('delays the underline after the last word', async () => {
		const wrapper = await mountSuspended(RevealTitle, { props: { title: 'About me' } });
		expect(wrapper.find('[data-slot="title-highlight"]').attributes('data-state')).not.toBe('still');
	});

	// The hero type is its own, and the app's classes (margins) are merged into it
	it('keeps the hero type and merges the app classes', async () => {
		const wrapper = await mountSuspended(RevealTitle, { props: { title: 'About me', headingLevel: 2, class: 'mt-6' } });
		expect(wrapper.find('h2').classes()).toEqual(expect.arrayContaining(['text-4xl', 'md:text-6xl', 'font-bold', 'mt-6']));
	});
});

// Centered title and subtitle over a landing section
describe('LandingSectionHeader', () => {
	// The last word is highlighted, the last two when the last one is very short
	it('highlights the last word, or the last two after a short one', async () => {
		const wrapper = await mountSuspended(LandingSectionHeader, { props: { title: 'How it works', subtitle: 'Three steps' } });
		expect(wrapper.find('h2 [data-slot="title-highlight"]').text()).toBe('works');
		expect(wrapper.find('p').text()).toBe('Three steps');
		const short = await mountSuspended(LandingSectionHeader, { props: { title: 'Why people love it', subtitle: 'Reasons' } });
		expect(short.find('[data-slot="title-highlight"]').text()).toBe('love it');
	});

	// headingLevel sets the tag, and drawDelay reaches the underline
	it('takes the heading level and the draw delay', async () => {
		const wrapper = await mountSuspended(LandingSectionHeader, { props: { title: 'How it works', subtitle: 'Three steps', headingLevel: 3, drawDelay: '300ms' } });
		expect(wrapper.find('h3').exists()).toBe(true);
		expect(wrapper.find('[data-slot="title-highlight"]').attributes('data-state')).not.toBe('still');
	});

	// The app's own scroll reveal attribute lands on the root
	it('passes the app attributes to its root', async () => {
		const wrapper = await mountSuspended(LandingSectionHeader, { props: { title: 'How it works', subtitle: 'Three steps' }, attrs: { 'data-aos': 'blur-up' } });
		expect(wrapper.find('[data-slot="landing-section-header"]').attributes('data-aos')).toBe('blur-up');
	});
});

// Decorative grid and glow layer of a card
describe('GridSpotlight', () => {
	let wrapper;

	// Unmount the layer
	afterEach(() => {
		wrapper?.unmount();
	});

	// It never blocks clicks and is hidden from assistive technology
	it('is a decorative layer', async () => {
		wrapper = await mountSuspended(GridSpotlight);
		const layer = wrapper.find('[data-slot="grid-spotlight"]');
		expect(layer.classes()).toEqual(expect.arrayContaining(['pointer-events-none', 'absolute', 'inset-0']));
		expect(layer.attributes('aria-hidden')).toBe('true');
	});

	// Anchored to a corner, the glow stays there
	it('pins the glow to a corner', async () => {
		wrapper = await mountSuspended(GridSpotlight, { props: { corner: 'top-right' } });
		expect(wrapper.find('[data-slot="grid-spotlight"]').attributes('style')).toContain('--spot-x: 100%');
	});
});