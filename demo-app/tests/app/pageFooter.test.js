import { describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { useState } from '#imports';
import { DashboardShell } from '@brumaombra/ui-vintage/dashboard-shell';
import { LandingFooter } from '@brumaombra/ui-vintage/landing-footer';
import { LandingShell } from '@brumaombra/ui-vintage/landing-shell';
import { defineComponent, h, nextTick, onMounted, ref } from 'vue';

// The footer of a page: one landmark, with everything the app puts at the bottom inside it
describe('page footer', () => {
	// The shells used to wrap LandingFooter in a second footer element, and screen readers announced both
	it.each([
		['LandingShell', LandingShell],
		['DashboardShell', DashboardShell]
	])('has a single footer element in %s', async (name, shell) => {
		const wrapper = await mountSuspended(shell, { slots: { footer: () => h(LandingFooter, { appName: 'Acme' }) } });
		expect(wrapper.findAll('footer')).toHaveLength(1);
		expect(wrapper.find('footer').text()).toContain('Acme');
	});

	// A disclaimer under the copyright belongs to the footer too
	it('shows the content of the app under the bottom bar', async () => {
		const wrapper = await mountSuspended(LandingFooter, { props: { appName: 'Acme' }, slots: { bottom: () => 'Not financial advice.' } });
		expect(wrapper.find('footer').text()).toContain('Not financial advice.');
	});

	// A page built last year says last year: the browser used to compute the new one while hydrating, so every prerendered page logged a mismatch from January 1st until the next build
	it('hydrates with the year of the server, then shows the current one', async () => {
		const currentYear = new Date().getFullYear();
		let hydratedText = '';

		// Receive the year of a page built last year, as from its payload
		useState('uiVintageFooterYear').value = currentYear - 1;

		// Read the footer as soon as it's mounted, before any update
		const wrapper = await mountSuspended(defineComponent({
			setup: () => {
				const footer = ref(null);
				onMounted(() => {
					hydratedText = footer.value.$el.textContent;
				});
				return () => h(LandingFooter, { ref: footer, appName: 'Acme' });
			}
		}));

		// Expect the first render to match the server, and the next one to show the current year
		await nextTick();
		expect(hydratedText).toContain(`© ${currentYear - 1} Acme`);
		expect(wrapper.text()).toContain(`© ${currentYear} Acme`);
	});

	// An app can still set its own year
	it('shows the year of the app when it passes one', async () => {
		const wrapper = await mountSuspended(LandingFooter, { props: { appName: 'Acme', year: 2020 } });
		expect(wrapper.text()).toContain('© 2020 Acme');
	});
});