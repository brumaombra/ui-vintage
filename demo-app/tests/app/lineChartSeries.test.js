import { afterEach, describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { h } from 'vue';
import { LineChart } from '@brumaombra/ui-vintage/line-chart';

// Three options over four days, one point a day for each (their chances add up to 100)
const DAY = 24 * 60 * 60 * 1000;
const start = Date.UTC(2026, 9, 1);
const times = [start, start + DAY, start + 2 * DAY, start + 3 * DAY];
const buildData = values => values.map((value, index) => [times[index], value]);
const options = [
	{ key: 'ada', label: 'Ada', color: 'rgb(255, 0, 0)', data: buildData([50, 40, 30, 20]) },
	{ key: 'alan', label: 'Alan', color: 'rgb(0, 128, 0)', data: buildData([30, 35, 40, 60]) },
	{ key: 'grace', label: 'Grace', color: 'rgb(0, 0, 255)', data: buildData([20, 25, 30, 20]) }
];
const formatPercent = value => `${Math.round(value)}%`;

// Press a key on the plot (the arrow keys move between the times)
const press = async (wrapper, key) => {
	await wrapper.find('[data-slot="line-chart-plot"]').trigger('keydown', { key });
};

// Read the rows of the tooltip: the key of each series and the text of its row
const readRows = wrapper => wrapper.findAll('[data-slot="line-chart-tooltip-row"]').map(row => [row.attributes('data-series'), row.text()]);

// Read a position (left or top, in percent) from the style of an element
const readPercent = (element, property) => Number(element.attributes('style').match(new RegExp(`${property}: ([\\d.]+)%`))[1]);

// Line chart with several lines: one per series, each in its colour
describe('LineChart with series', () => {
	let wrapper;

	// Unmount the chart
	afterEach(() => {
		wrapper?.unmount();
	});

	// Each series is a line of its own, in its colour, inside the one group that draws and fades them together
	it('draws a line per series in its colour', async () => {
		// Draw the three options as steps on a 0 to 100 scale
		wrapper = await mountSuspended(LineChart, { props: { series: options, curve: 'step', min: 0, max: 100, animate: false } });
		const lines = wrapper.findAll('[data-slot="line-chart-line"]');

		// Expect a line per series, in their order and colours, in a single group
		expect(wrapper.findAll('[data-slot="line-chart-series"]')).toHaveLength(1);
		expect(lines.map(line => line.attributes('data-series'))).toEqual(['ada', 'alan', 'grace']);
		expect(lines.map(line => line.attributes('style'))).toEqual(['color: rgb(255, 0, 0);', 'color: rgb(0, 128, 0);', 'color: rgb(0, 0, 255);']);
		expect(lines[0].attributes('stroke')).toBe('currentColor');
		expect(lines[0].attributes('d')).toMatch(/^M 0 500 H 333\.\d+ V 600/);
	});

	// Each line has its own fill in its colour, unless the fill is turned off
	it('fills under each line in its colour', async () => {
		// Draw the options with their fill
		wrapper = await mountSuspended(LineChart, { props: { series: options, min: 0, max: 100, animate: false } });
		const areas = wrapper.findAll('[data-slot="line-chart-area"]');

		// Expect an area per series, each filled with a gradient in its colour
		expect(areas).toHaveLength(3);
		const fillId = areas[1].attributes('fill').match(/^url\(#(.+)\)$/)[1];
		expect(wrapper.find(`linearGradient[id="${fillId}"]`).attributes('style')).toBe('color: rgb(0, 128, 0);');

		// Turn the fill off: the lines stay, the areas and their gradients go
		await wrapper.setProps({ fill: false });
		expect(wrapper.findAll('[data-slot="line-chart-area"]')).toHaveLength(0);
		expect(wrapper.findAll('linearGradient')).toHaveLength(0);
		expect(wrapper.findAll('[data-slot="line-chart-line"]')).toHaveLength(3);
	});

	// A series without a colour gets the chart colours of the theme, in turn
	it('colours the series without a colour from the theme', async () => {
		// Draw the options without their colours
		const series = options.map(({ color, ...option }) => option);
		wrapper = await mountSuspended(LineChart, { props: { series, animate: false } });

		// Expect the first three chart colours
		const colors = wrapper.findAll('[data-slot="line-chart-line"]').map(line => line.attributes('style'));
		expect(colors).toEqual(['color: var(--chart-1);', 'color: var(--chart-2);', 'color: var(--chart-3);']);
	});

	// The tooltip lists every series at the hovered time, the highest first, and a dot on each line marks its value
	it('lists every series in the tooltip, the highest first', async () => {
		// Show the first time
		wrapper = await mountSuspended(LineChart, { props: { series: options, min: 0, max: 100, formatY: formatPercent, locale: 'en-US', timeZone: 'UTC', animate: false } });
		await press(wrapper, 'Home');

		// Expect the date, then each option with its chance, the highest first
		const tooltip = wrapper.find('[data-slot="line-chart-tooltip"]');
		expect(tooltip.text()).toContain('Oct 1');
		expect(readRows(wrapper)).toEqual([['ada', 'Ada50%'], ['alan', 'Alan30%'], ['grace', 'Grace20%']]);

		// Expect a dot on each line, at its value and in its colour
		const dots = wrapper.findAll('[data-slot="line-chart-active-point"]');
		expect(dots.map(dot => dot.attributes('data-series'))).toEqual(['ada', 'alan', 'grace']);
		expect(dots.map(dot => readPercent(dot, 'top'))).toEqual([50, 70, 80]);
		expect(dots[0].attributes('style')).toContain('color: rgb(255, 0, 0)');

		// Move to the last time: Alan leads, and Ada stays before Grace on their tie (the order of the series)
		await press(wrapper, 'End');
		expect(readRows(wrapper)).toEqual([['alan', 'Alan60%'], ['ada', 'Ada20%'], ['grace', 'Grace20%']]);

		// Hide the tooltip with Escape
		await press(wrapper, 'Escape');
		expect(wrapper.find('[data-slot="line-chart-tooltip"]').exists()).toBe(false);
		expect(wrapper.find('[data-slot="line-chart-active-point"]').exists()).toBe(false);
	});

	// The arrow keys stop at each time once, however many lines have a point there
	it('stops at each time once', async () => {
		// Show the first time, then move right three times with a custom tooltip that shows the index
		wrapper = await mountSuspended(LineChart, {
			props: { series: options, animate: false },
			slots: { tooltip: ({ index, point, values }) => h('p', { class: 'custom-tooltip' }, `${index} ${point[0] === times[index]} ${values.map(value => value.key).join(',')}`) }
		});
		await press(wrapper, 'Home');
		await press(wrapper, 'ArrowRight');
		await press(wrapper, 'ArrowRight');
		await press(wrapper, 'ArrowRight');

		// Expect the last time, with the values of the series the highest first
		expect(wrapper.find('.custom-tooltip').text()).toBe('3 true alan,ada,grace');
		await press(wrapper, 'ArrowRight');
		expect(wrapper.find('.custom-tooltip').text()).toBe('3 true alan,ada,grace');
	});

	// Lines with their own times: a step holds its value until the next point, a straight line follows its segment, and a line is left out where it doesn't reach
	it('reads the value of each line between its points', async () => {
		// Two lines that take turns: one on the first and third day, the other on the second and fourth
		const series = [
			{ key: 'early', label: 'Early', data: [[times[0], 10], [times[2], 30]] },
			{ key: 'late', label: 'Late', data: [[times[1], 50], [times[3], 70]] }
		];
		wrapper = await mountSuspended(LineChart, { props: { series, curve: 'step', formatY: formatPercent, animate: false } });

		// Expect only the early line on the first day, and the late one only on the last
		await press(wrapper, 'Home');
		expect(readRows(wrapper)).toEqual([['early', 'Early10%']]);
		await press(wrapper, 'End');
		expect(readRows(wrapper)).toEqual([['late', 'Late70%']]);

		// Expect the early step still at 10 on the second day
		await press(wrapper, 'Home');
		await press(wrapper, 'ArrowRight');
		expect(readRows(wrapper)).toEqual([['late', 'Late50%'], ['early', 'Early10%']]);

		// Expect a straight early line halfway between 10 and 30 on the second day
		await wrapper.setProps({ curve: 'linear' });
		expect(readRows(wrapper)).toEqual([['late', 'Late50%'], ['early', 'Early20%']]);
	});

	// Each line gets a live dot on its last point, in its colour, unless turned off
	it('marks the last point of each line', async () => {
		// Draw the options on a 0 to 100 scale
		wrapper = await mountSuspended(LineChart, { props: { series: options, min: 0, max: 100, animate: false } });
		const dots = wrapper.findAll('[data-slot="line-chart-last-point"]');

		// Expect a dot at the end of each line, at its last value and in its colour
		expect(dots.map(dot => dot.attributes('data-series'))).toEqual(['ada', 'alan', 'grace']);
		expect(dots.map(dot => readPercent(dot, 'left'))).toEqual([100, 100, 100]);
		expect(dots.map(dot => readPercent(dot, 'top'))).toEqual([80, 40, 80]);
		expect(dots[1].attributes('style')).toContain('color: rgb(0, 128, 0)');

		// Expect still dots, with no pulsing halo (a pulse on every line was busy)
		expect(wrapper.find('[data-slot="line-chart-last-point"] *').exists()).toBe(false);
		expect(dots.every(dot => !dot.classes().includes('motion-safe:animate-ping'))).toBe(true);

		// Turn the dots off
		await wrapper.setProps({ showLastPoint: false });
		expect(wrapper.find('[data-slot="line-chart-last-point"]').exists()).toBe(false);
	});

	// A line of a single point among other times used to run across the whole chart, with its dot at the right edge and a value in the tooltip at every time
	it('draws a line of a single point at its own time', async () => {
		// A line over three days, and a line with a single point on the middle day
		const series = [
			{ key: 'long', label: 'Long', data: [[times[0], 10], [times[1], 20], [times[2], 30]] },
			{ key: 'lone', label: 'Lone', data: [[times[1], 50]] }
		];
		wrapper = await mountSuspended(LineChart, { props: { series, min: 0, max: 100, formatY: formatPercent, animate: false } });

		// Expect the lone line to start and end at its point, with its dot there
		expect(wrapper.findAll('[data-slot="line-chart-line"]').map(line => line.attributes('d'))).toEqual(['M 0 900 L 500 800 L 1000 700', 'M 500 500']);
		const dots = wrapper.findAll('[data-slot="line-chart-last-point"]');
		expect(dots.map(dot => readPercent(dot, 'left'))).toEqual([100, 50]);
		expect(dots.map(dot => readPercent(dot, 'top'))).toEqual([70, 50]);

		// Expect the lone line in the tooltip only at its time
		await press(wrapper, 'Home');
		expect(readRows(wrapper)).toEqual([['long', 'Long10%']]);
		await press(wrapper, 'ArrowRight');
		expect(readRows(wrapper)).toEqual([['lone', 'Lone50%'], ['long', 'Long20%']]);
		await press(wrapper, 'End');
		expect(readRows(wrapper)).toEqual([['long', 'Long30%']]);
	});

	// With a single time in the whole chart, each line is flat across it, as a single point of data is
	it('draws flat lines when the chart has a single time', async () => {
		// Two lines with their only point at the same time
		const series = [
			{ key: 'first', label: 'First', data: [[times[0], 10]] },
			{ key: 'second', label: 'Second', data: [[times[0], 50]] }
		];
		wrapper = await mountSuspended(LineChart, { props: { series, min: 0, max: 100, formatY: formatPercent, animate: false } });

		// Expect each line across the chart, with its dot at the right edge
		expect(wrapper.findAll('[data-slot="line-chart-line"]').map(line => line.attributes('d'))).toEqual(['M 0 900 H 1000', 'M 0 500 H 1000']);
		expect(wrapper.findAll('[data-slot="line-chart-last-point"]').map(dot => readPercent(dot, 'left'))).toEqual([100, 100]);

		// Expect both lines in the tooltip
		await press(wrapper, 'End');
		expect(readRows(wrapper)).toEqual([['second', 'Second50%'], ['first', 'First10%']]);
	});

	// Without a min and a max, the range covers every line
	it('fits the automatic range to every series', async () => {
		// Draw a small line and a large one
		const series = [
			{ key: 'small', label: 'Small', data: [[times[0], 10], [times[1], 20]] },
			{ key: 'large', label: 'Large', data: [[times[0], 400], [times[1], 1380]] }
		];
		wrapper = await mountSuspended(LineChart, { props: { series, formatY: value => String(value), animate: false } });

		// Expect labels from the bottom of the small line to the top of the large one
		const labels = wrapper.findAll('[aria-hidden="true"] span.absolute').map(label => label.text()).filter(Boolean);
		expect(labels).toContain('0');
		expect(labels).toContain('1500');
	});

	// The lines draw themselves in together, fade out on a new redrawKey, and draw again once the new data arrives
	it('draws the lines in, and again on a new redrawKey', async () => {
		// Let the lines draw themselves in
		wrapper = await mountSuspended(LineChart, { props: { series: options, min: 0, max: 100, redrawKey: 'all' } });
		const readState = () => wrapper.find('[data-slot="line-chart-series"]').attributes('data-state');
		await new Promise(resolve => setTimeout(resolve, 1200));
		expect(readState()).toBe('drawn');
		expect(wrapper.findAll('[data-slot="line-chart-last-point"]').every(dot => !dot.classes().includes('opacity-0'))).toBe(true);

		// Pick another period: the old lines fade out, with their dots
		await wrapper.setProps({ redrawKey: '30d' });
		expect(readState()).toBe('faded');
		expect(wrapper.findAll('[data-slot="line-chart-last-point"]').every(dot => dot.classes().includes('opacity-0'))).toBe(true);

		// Send the data of the period: the new lines draw themselves in
		await wrapper.setProps({ series: options.map(option => ({ ...option, data: option.data.slice(1) })) });
		await new Promise(resolve => setTimeout(resolve, 260));
		expect(readState()).toBe('drawing');
		await new Promise(resolve => setTimeout(resolve, 1000));
		expect(readState()).toBe('drawn');
	});

	// The default formats of the time follow the given time zone
	it('shows the times in the given time zone', async () => {
		// Show midnight UTC of October 1st in Pago Pago (eleven hours behind) and in Tokyo (nine ahead)
		wrapper = await mountSuspended(LineChart, { props: { series: options, locale: 'en-US', timeZone: 'Pacific/Pago_Pago', animate: false } });
		await press(wrapper, 'Home');

		// Expect September 30th in Pago Pago, on the first time label and in the tooltip
		expect(wrapper.find('[data-slot="line-chart-x-labels"] span').text()).toBe('Sep 30');
		expect(wrapper.find('[data-slot="line-chart-tooltip"]').text()).toContain('Sep 30');

		// Expect nine in the morning in Tokyo
		await wrapper.setProps({ timeZone: 'Asia/Tokyo' });
		expect(wrapper.find('[data-slot="line-chart-tooltip"]').text()).toContain('09:00');
	});

	// Without series there is a grid but no line, no dot and no tooltip
	it('handles no series', async () => {
		// Draw an empty list of series
		wrapper = await mountSuspended(LineChart, { props: { series: [], min: 0, max: 100, animate: false } });

		// Expect nothing drawn, and no tooltip on the keys
		expect(wrapper.find('[data-slot="line-chart-line"]').exists()).toBe(false);
		expect(wrapper.find('[data-slot="line-chart-last-point"]').exists()).toBe(false);
		await press(wrapper, 'End');
		expect(wrapper.find('[data-slot="line-chart-tooltip"]').exists()).toBe(false);
	});

	// The chart is a figure named by its label, and the tooltip is announced as it moves
	it('is a labelled figure with an announced tooltip', async () => {
		// Draw the options with a label
		wrapper = await mountSuspended(LineChart, { props: { series: options, ariaLabel: 'Chance of each option', animate: false } });
		await press(wrapper, 'Home');

		// Expect the figure, its label, and the tooltip as a status
		expect(wrapper.find('[data-slot="line-chart"]').attributes('role')).toBe('figure');
		expect(wrapper.find('[data-slot="line-chart"]').attributes('aria-label')).toBe('Chance of each option');
		expect(wrapper.find('[data-slot="line-chart-tooltip"]').attributes('role')).toBe('status');
	});
});