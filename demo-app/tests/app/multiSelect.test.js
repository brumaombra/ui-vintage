import { describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { MultiSelect } from '@brumaombra/ui-vintage/multi-select';

// Options shared by the tests
const OPTIONS = [
	{ value: 'plan', label: 'A savings plan' },
	{ value: 'bank', label: 'A bank account' },
	{ value: 'web', label: 'A web platform' }
];

// The field: the placeholder, the first picked label and a count of the others
describe('MultiSelect', () => {
	// Nothing picked shows the placeholder and no count
	it('shows the placeholder when nothing is picked', async () => {
		// Mount with an empty selection
		const wrapper = await mountSuspended(MultiSelect, { props: { options: OPTIONS, modelValue: [], placeholder: 'All brokers' } });

		// Expect the placeholder and no count
		expect(wrapper.find('[data-slot="multi-select-value"]').text()).toBe('All brokers');
		expect(wrapper.find('[data-slot="multi-select-count"]').exists()).toBe(false);
	});

	// The translated placeholder is the fallback
	it('falls back to the translated placeholder', async () => {
		// Mount without a placeholder
		const wrapper = await mountSuspended(MultiSelect, { props: { options: OPTIONS } });

		// Expect the English placeholder
		expect(wrapper.find('[data-slot="multi-select-value"]').text()).toBe('Select options');
	});

	// Several picks show the first one in the order of the list, and how many more
	it('shows the first picked label and counts the others', async () => {
		// Mount with two picks, in the reverse order of the list
		const wrapper = await mountSuspended(MultiSelect, { props: { options: OPTIONS, modelValue: ['web', 'plan'] } });

		// Expect the first option of the list and a +1
		expect(wrapper.find('[data-slot="multi-select-value"]').text()).toContain('A savings plan');
		expect(wrapper.find('[data-slot="multi-select-count"]').text()).toBe('+1');
	});
});

// Attributes such as aria-labelledby name the field
describe('MultiSelect attributes', () => {
	// The field gets the attributes passed to the component
	it('passes its attributes to the field', async () => {
		// Mount with a label id
		const wrapper = await mountSuspended(MultiSelect, { props: { options: OPTIONS }, attrs: { 'aria-labelledby': 'topics-label' } });

		// Expect the trigger to carry it
		expect(wrapper.find('[data-slot="multi-select"]').attributes('aria-labelledby')).toBe('topics-label');
	});
});
