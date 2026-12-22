import { describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { DashboardShell } from '@brumaombra/ui-vintage/dashboard-shell';
import { LandingFooter } from '@brumaombra/ui-vintage/landing-footer';
import { LandingShell } from '@brumaombra/ui-vintage/landing-shell';
import { h } from 'vue';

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
});