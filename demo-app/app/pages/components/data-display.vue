<script setup lang="ts">
import { computed, ref } from 'vue';
import ChartLineData02Icon from '@hugeicons/core-free-icons/ChartLineData02Icon';
import Delete02Icon from '@hugeicons/core-free-icons/Delete02Icon';
import FavouriteIcon from '@hugeicons/core-free-icons/FavouriteIcon';
import GlobeIcon from '@hugeicons/core-free-icons/GlobeIcon';
import Invoice01Icon from '@hugeicons/core-free-icons/Invoice01Icon';
import Mail01Icon from '@hugeicons/core-free-icons/Mail01Icon';
import Money03Icon from '@hugeicons/core-free-icons/Money03Icon';
import Notification03Icon from '@hugeicons/core-free-icons/Notification03Icon';
import PackageIcon from '@hugeicons/core-free-icons/PackageIcon';
import RefreshIcon from '@hugeicons/core-free-icons/RefreshIcon';
import Rocket01Icon from '@hugeicons/core-free-icons/Rocket01Icon';
import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
import ShieldUserIcon from '@hugeicons/core-free-icons/ShieldUserIcon';
import Table01Icon from '@hugeicons/core-free-icons/Table01Icon';
import UserGroupIcon from '@hugeicons/core-free-icons/UserGroupIcon';
import ZapIcon from '@hugeicons/core-free-icons/ZapIcon';
import Sun03Icon from '@hugeicons/core-free-icons/Sun03Icon';
import Link04Icon from '@hugeicons/core-free-icons/Link04Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { AnimatedNumber } from '@brumaombra/ui-vintage/animated-number';
import { Avatar, AvatarFallback, AvatarGroup, AvatarImage } from '@brumaombra/ui-vintage/avatar';
import { Badge } from '@brumaombra/ui-vintage/badge';
import { Button } from '@brumaombra/ui-vintage/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@brumaombra/ui-vintage/card';
import { Chip } from '@brumaombra/ui-vintage/chip';
import { DataList, DataListItem, DataListLabel, DataListValue } from '@brumaombra/ui-vintage/data-list';
import { DataTable } from '@brumaombra/ui-vintage/data-table';
import type { DataTableColumn, DataTableSort } from '@brumaombra/ui-vintage/data-table';
import { InfoCard } from '@brumaombra/ui-vintage/info-card';
import { LineChart } from '@brumaombra/ui-vintage/line-chart';
import type { LineChartPoint, LineChartSeries } from '@brumaombra/ui-vintage/line-chart';
import { ListGroup, ListRow } from '@brumaombra/ui-vintage/list';
import { Slider } from '@brumaombra/ui-vintage/slider';
import { Input } from '@brumaombra/ui-vintage/input';
import { showMessageToast } from '@brumaombra/ui-vintage/message-toast';
import { SimplePagination } from '@brumaombra/ui-vintage/pagination';
import { Progress } from '@brumaombra/ui-vintage/progress';
import { ProgressComponent } from '@brumaombra/ui-vintage/progress-component';
import { SingleValueCard } from '@brumaombra/ui-vintage/single-value-card';
import { StatStrip } from '@brumaombra/ui-vintage/stat-strip';
import { Skeleton } from '@brumaombra/ui-vintage/skeleton';
import { Switch } from '@brumaombra/ui-vintage/switch';
import { ToggleGroup, ToggleGroupItem } from '@brumaombra/ui-vintage/toggle-group';
import { VideoPlayer } from '@brumaombra/ui-vintage/video-player';
import { YouTubeVideo } from '@brumaombra/ui-vintage/youtube-video';
import DemoPageHeader from '~/components/demo/DemoPageHeader.vue';
import DemoSection from '~/components/demo/DemoSection.vue';

definePageMeta({ layout: 'dashboard' });

type ToneColor = 'gray' | 'green' | 'red' | 'blue' | 'yellow';

// Data table
interface Customer {
	id: number;
	name: string;
	email: string;
	status: 'Active' | 'Trial' | 'Churned' | 'Past due';
	plan: string;
	mrr: number;
	seats: number;
}

const customers = ref<Customer[]>([
	{ id: 1, name: 'Ada Lovelace', email: 'ada@analytical.io', status: 'Active', plan: 'Enterprise', mrr: 4200, seats: 48 },
	{ id: 2, name: 'Alan Turing', email: 'alan@bletchley.dev', status: 'Active', plan: 'Pro', mrr: 490, seats: 10 },
	{ id: 3, name: 'Grace Hopper', email: 'grace@cobol.org', status: 'Past due', plan: 'Pro', mrr: 245, seats: 5 },
	{ id: 4, name: 'Linus Torvalds', email: 'linus@kernel.org', status: 'Trial', plan: 'Starter', mrr: 0, seats: 2 },
	{ id: 5, name: 'Margaret Hamilton', email: 'margaret@apollo.space', status: 'Active', plan: 'Enterprise', mrr: 3100, seats: 36 },
	{ id: 6, name: 'Dennis Ritchie', email: 'dmr@bell-labs.com', status: 'Churned', plan: 'Pro', mrr: 0, seats: 0 },
	{ id: 7, name: 'Barbara Liskov', email: 'barbara@mit.edu', status: 'Active', plan: 'Pro', mrr: 735, seats: 15 },
	{ id: 8, name: 'Ken Thompson', email: 'ken@plan9.dev', status: 'Trial', plan: 'Starter', mrr: 0, seats: 3 }
]);
const columns: DataTableColumn<Customer>[] = [
	{ key: 'name', label: 'Customer', sortable: true },
	{ key: 'status', label: 'Status', sortable: true },
	{ key: 'plan', label: 'Plan', sortable: true },
	{ key: 'seats', label: 'Seats', sortable: true, align: 'right' },
	{ key: 'mrr', label: 'MRR', sortable: true, align: 'right', format: value => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(Number(value)) }
];
const statusColors: Record<Customer['status'], ToneColor> = { 'Active': 'green', 'Trial': 'blue', 'Churned': 'gray', 'Past due': 'red' };
const selected = ref<PropertyKey[]>([2, 5]);
const sort = ref<DataTableSort | null>({ key: 'mrr', direction: 'desc' });
const query = ref('');
const tableLoading = ref(false);
const page = ref(1);
const filteredCustomers = computed(() => customers.value.filter(customer => `${customer.name} ${customer.email} ${customer.plan}`.toLowerCase().includes(query.value.toLowerCase())));

// Remove the selected rows (they animate out)
const handleDeleteSelected = () => {
	const count = selected.value.length;
	customers.value = customers.value.filter(customer => !selected.value.includes(customer.id));
	selected.value = [];
	showMessageToast({ message: `${count} customer(s) removed.`, type: 'success', action: { label: 'Undo', onClick: handleReset } });
};

// Restore demo data with a short loading state
const handleReset = async () => {
	tableLoading.value = true;
	await new Promise(resolve => setTimeout(resolve, 900));
	customers.value = [
		{ id: 1, name: 'Ada Lovelace', email: 'ada@analytical.io', status: 'Active', plan: 'Enterprise', mrr: 4200, seats: 48 },
		{ id: 2, name: 'Alan Turing', email: 'alan@bletchley.dev', status: 'Active', plan: 'Pro', mrr: 490, seats: 10 },
		{ id: 3, name: 'Grace Hopper', email: 'grace@cobol.org', status: 'Past due', plan: 'Pro', mrr: 245, seats: 5 },
		{ id: 4, name: 'Linus Torvalds', email: 'linus@kernel.org', status: 'Trial', plan: 'Starter', mrr: 0, seats: 2 },
		{ id: 5, name: 'Margaret Hamilton', email: 'margaret@apollo.space', status: 'Active', plan: 'Enterprise', mrr: 3100, seats: 36 },
		{ id: 6, name: 'Dennis Ritchie', email: 'dmr@bell-labs.com', status: 'Churned', plan: 'Pro', mrr: 0, seats: 0 },
		{ id: 7, name: 'Barbara Liskov', email: 'barbara@mit.edu', status: 'Active', plan: 'Pro', mrr: 735, seats: 15 },
		{ id: 8, name: 'Ken Thompson', email: 'ken@plan9.dev', status: 'Trial', plan: 'Starter', mrr: 0, seats: 3 }
	];
	tableLoading.value = false;
};

// Stats
const stats = ref({ revenue: 48290, customers: 1284, conversion: 3.8, churn: 1.2 });
const randomizeStats = () => {
	stats.value = {
		revenue: Math.round(30000 + Math.random() * 40000),
		customers: Math.round(900 + Math.random() * 800),
		conversion: Math.round((2 + Math.random() * 4) * 10) / 10,
		churn: Math.round((0.5 + Math.random() * 2) * 10) / 10
	};
};

// Chips
const chips = ref([
	{ id: 1, text: 'design-system', color: 'gray' as ToneColor },
	{ id: 2, text: 'motion', color: 'yellow' as ToneColor },
	{ id: 3, text: 'accessibility', color: 'green' as ToneColor },
	{ id: 4, text: 'nuxt', color: 'blue' as ToneColor },
	{ id: 5, text: 'breaking', color: 'red' as ToneColor }
]);

// Progress and skeleton
const uploadProgress = ref(35);
const contentLoaded = ref(false);
const listEmails = ref(true);
const listBrightness = ref([60]);
const advanceProgress = () => {
	uploadProgress.value = uploadProgress.value >= 100 ? 0 : Math.min(100, uploadProgress.value + 20 + Math.round(Math.random() * 15));
};

const team = [
	{ name: 'Ada Lovelace', img: '/images/avatars/ada-lovelace.jpg', status: 'online' as const },
	{ name: 'Alan Turing', img: '/images/avatars/alan-turing.jpg', status: 'busy' as const },
	{ name: 'Grace Hopper', img: '/images/avatars/grace-hopper.jpg', status: 'away' as const },
	{ name: 'Linus Torvalds', img: '', status: 'offline' as const },
	{ name: 'Margaret Hamilton', img: '/images/avatars/margaret-hamilton.jpg', status: 'online' as const },
	{ name: 'Dennis Ritchie', img: '', status: 'online' as const },
	{ name: 'Barbara Liskov', img: '/images/avatars/barbara-liskov.jpg', status: 'online' as const }
];

const tableCode = `<DataTable v-model:selected="selected" v-model:sort="sort" :columns="columns" :rows="rows" selectable :loading="loading">
    <template #cell-status="{ value }">
        <Badge :text="value" :color="statusColors[value]" dot />
    </template>
</DataTable>`;

const statsCode = `<SingleValueCard label="Revenue" :value="48290" :icon="Money03Icon" :trend="12.4" trend-label="vs last month"
    :format-options="{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }" />

<StatStrip :items="[
    { icon: UserGroupIcon, value: 1284, label: 'customers' },
    { icon: Invoice01Icon, value: 312, label: 'invoices' },
    { icon: Money03Icon, value: 48290, label: 'revenue', formatOptions: { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } }
]" />

<AnimatedNumber :value="total" :duration="900" />`;

// Line charts: a stepped chance (each trade moves it, it holds until the next one) and a smooth daily total, both from a seeded walk so they look the same on every load
const DAY = 24 * 60 * 60 * 1000;
const chartStart = Date.UTC(2026, 9, 1);
const seededWalk = ({ count, start, spread, seed, minimum = -Infinity, maximum = Infinity }: { count: number; start: number; spread: number; seed: number; minimum?: number; maximum?: number }) => {
	let value = start;
	let state = seed;
	return Array.from({ length: count }, () => {
		state = (state * 16807) % 2147483647;
		value = Math.min(maximum, Math.max(minimum, value + ((state / 2147483647) - 0.5) * spread));
		return value;
	});
};
const chanceHistory = ref<LineChartPoint[]>(seededWalk({ count: 40, start: 50, spread: 12, seed: 7, minimum: 3, maximum: 97 }).map((value, index) => [chartStart + index * DAY * 0.8, Math.round(value * 10) / 10]));
const revenueHistory = ref<LineChartPoint[]>(seededWalk({ count: 30, start: 1600, spread: 420, seed: 11, minimum: 400 }).map((value, index) => [chartStart + index * DAY, Math.round(value)]));
const formatPercent = (value: number) => `${Math.round(value)}%`;
const formatEuro = (value: number) => new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value);

// The period of the chance chart: a new period draws the line again (its redrawKey), a new trade only adds a step
const chancePeriod = ref('all');
const visibleChanceHistory = computed(() => chancePeriod.value === 'all' ? chanceHistory.value : chanceHistory.value.slice(-Math.round(chanceHistory.value.length / 3)));
const selectChancePeriod = (period: unknown) => {
	if (typeof period === 'string' && period) chancePeriod.value = period;
};

// Several lines: the chance of each of four options, which add up to 100 at every point (each line in a chart colour of the theme, the default of a series without a colour)
const optionNames = ['Ada', 'Alan', 'Grace', 'Linus'];
const optionWalks = optionNames.map((_, index) => seededWalk({ count: 30, start: 25, spread: 14, seed: 23 + index * 31, minimum: 2 }));
const optionSeries: LineChartSeries[] = optionNames.map((name, optionIndex) => ({
	key: name.toLowerCase(),
	label: name,
	data: optionWalks[optionIndex].map((value, pointIndex): LineChartPoint => {
		const total = optionWalks.reduce((sum, walk) => sum + walk[pointIndex], 0);
		return [chartStart + pointIndex * DAY, Math.round(value / total * 1000) / 10];
	})
}));

// Add a point to the chance chart, one step after the last one
const addChancePoint = () => {
	const [lastTime, lastValue] = chanceHistory.value[chanceHistory.value.length - 1];
	const nextValue = Math.min(97, Math.max(3, lastValue + (Math.random() - 0.5) * 16));
	chanceHistory.value = [...chanceHistory.value, [lastTime + DAY * 0.8, Math.round(nextValue * 10) / 10]];
};

const lineChartCode = `<!-- The line draws itself when the chart appears, and again when redrawKey changes (a new period); other data updates change it in place -->
<LineChart :data="history" :redraw-key="period" curve="step" :min="0" :max="100" :y-ticks="[0, 25, 50, 75, 100]"
    :reference-line="50" :format-y="value => \`\${Math.round(value)}%\`" aria-label="Chance over time" class="h-64 md:h-80">
    <!-- Optional: your own tooltip -->
    <template #tooltip="{ point }">
        <div class="rounded border border-border bg-card px-3 py-2 shadow-elevated-md">{{ point[1] }}%</div>
    </template>
</LineChart>

<LineChart :data="revenue" :format-y="formatEuro" :show-last-point="false" class="h-56" />

<!-- Several lines: a series each, in its colour (the chart colours of the theme by default); the tooltip lists them all, the highest first -->
<LineChart :series="[
    { key: 'ada', label: 'Ada', color: 'var(--chart-1)', data: adaHistory },
    { key: 'alan', label: 'Alan', color: 'var(--chart-2)', data: alanHistory }
]" curve="step" :min="0" :fill="false" :format-y="formatPercent"
    aria-label="Chance of each option over time" class="h-64 md:h-80" />`;

const listCode = `<ListGroup title="Preferences" hint="Saved as soon as they change.">
    <ListRow label="Favourites" :icon="FavouriteIcon" icon-tile to="/favourites" :badge="3" />
    <ListRow label="Language" :icon="GlobeIcon" value="English" action @click="openLanguages" />
    <ListRow label="Email notifications" :icon="Mail01Icon" label-for="emails">
        <template #trailing><Switch id="emails" v-model="emails" /></template>
    </ListRow>
    <ListRow label="Delete account" :icon="Delete02Icon" action danger @click="confirmDelete" />
</ListGroup>

<!-- A description, a value that wraps, and content under the label (a slider) -->
<ListGroup title="Device">
    <ListRow label="Rotate all scenes" description="One after the other" :icon="RepeatIcon" action @click="pick" />
    <ListRow label="Hostname" :icon="Link04Icon" value="gizmo-reolink-switch.local" wrap-value />
    <ListRow label="Brightness" :icon="Sun03Icon" :value="\`\${brightness[0]}%\`">
        <Slider v-model="brightness" thumb-label="Brightness" />
    </ListRow>
</ListGroup>`;

const avatarCode = `<Avatar size="lg" status="online">
    <AvatarImage src="/ada.jpg" />
    <AvatarFallback name="Ada Lovelace" />
</Avatar>

<AvatarGroup :max="4">...</AvatarGroup>`;

const videoPlayerCode = `<VideoPlayer src="/videos/sample.mp4" poster="/videos/sample.webp" captions="/videos/sample.vtt" captions-label="English" title="The 50/30/20 budget" :duration="8" />`;
const youtubeVideoCode = `<YouTubeVideo video-id="8q8d8sys3Ls" title="Nest comparison: WaKooshi Venus vs Mercury" />`;
</script>

<template>
	<div class="flex flex-col gap-12">
		<DemoPageHeader eyebrow="Components" title="Data display" description="Tables that animate their rows on sort, numbers that count, and cards that lift on hover." :icon="Table01Icon" />

		<!-- Data table -->
		<DemoSection id="data-table" title="Data table" badge="New" description="Typed columns, natural sorting with FLIP-animated rows, selection with an indeterminate header, cell slots, and a skeleton loading state." :code="tableCode">
			<div class="flex flex-col gap-4">
				<!-- Toolbar -->
				<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
					<div class="relative w-full sm:max-w-xs">
						<Input v-model="query" placeholder="Filter customers..." size="sm">
							<template #prefix><HugeiconsIcon :icon="Search01Icon" /></template>
						</Input>
					</div>
					<div class="flex items-center gap-2">
						<Transition enter-active-class="transition-[opacity,scale] duration-300 ease-bounce" enter-from-class="opacity-0 scale-75" leave-active-class="transition-[opacity,scale] duration-150" leave-to-class="opacity-0 scale-90">
							<Button v-if="selected.length" variant="red" size="sm" @click="handleDeleteSelected">
								<HugeiconsIcon :icon="Delete02Icon" />
								Delete {{ selected.length }}
							</Button>
						</Transition>
						<Button variant="secondary" size="sm" @click="handleReset">
							<HugeiconsIcon :icon="RefreshIcon" />
							Reload
						</Button>
					</div>
				</div>

				<DataTable v-model:selected="selected" v-model:sort="sort" :columns="columns" :rows="filteredCustomers" selectable :loading="tableLoading" empty-text="No customers match your filter.">
					<!-- Customer cell -->
					<template #cell-name="{ row }">
						<div class="flex items-center gap-3">
							<Avatar size="sm">
								<AvatarFallback :name="row.name" />
							</Avatar>
							<div class="flex flex-col">
								<span class="font-semibold">{{ row.name }}</span>
								<span class="text-[11px] text-muted-foreground">{{ row.email }}</span>
							</div>
						</div>
					</template>

					<!-- Status cell -->
					<template #cell-status="{ row }">
						<Badge :text="row.status" :color="statusColors[row.status as Customer['status']]" dot :pulse="row.status === 'Past due'" />
					</template>
				</DataTable>

				<!-- Footer -->
				<div class="flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
					<span>{{ selected.length }} of {{ filteredCustomers.length }} row(s) selected</span>
					<SimplePagination v-model:page="page" :total="filteredCustomers.length * 6" :items-per-page="8" />
				</div>
			</div>
		</DemoSection>

		<!-- Stats -->
		<DemoSection id="stats" title="Stats & numbers" badge="Updated" description="Stat cards and the compact StatStrip. Numeric values count up on mount and tween to new values. Trend badges and descriptions are optional." :code="statsCode">
			<div class="flex flex-col gap-6">
				<div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
					<SingleValueCard label="Revenue" :value="stats.revenue" :icon="Money03Icon" :trend="12.4" trend-label="vs last month" :format-options="{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }" />
					<SingleValueCard label="Customers" :value="stats.customers" :icon="UserGroupIcon" :trend="4.1" />
					<SingleValueCard label="Conversion" :value="stats.conversion / 100" :icon="ChartLineData02Icon" :trend="-0.6" :format-options="{ style: 'percent', maximumFractionDigits: 1 }" value-color="green" />
					<SingleValueCard label="Churn" :value="`${stats.churn}%`" :icon="ZapIcon" value-color="red" description="Static string values render as-is." />
				</div>
				<div class="flex justify-center">
					<StatStrip :items="[
						{ icon: UserGroupIcon, value: stats.customers, label: 'customers' },
						{ icon: Invoice01Icon, value: Math.round(stats.customers / 4.1), label: 'invoices' },
						{ icon: Money03Icon, value: stats.revenue, label: 'revenue', formatOptions: { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 } }
					]" />
				</div>
				<div class="flex flex-col items-center gap-3 rounded border border-dashed border-border py-6">
					<span class="text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">Total processed</span>
					<AnimatedNumber :value="stats.revenue * 24" :format-options="{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }" class="text-4xl font-semibold tracking-tight sm:text-5xl" />
					<Button variant="secondary" size="sm" @click="randomizeStats">
						<HugeiconsIcon :icon="RefreshIcon" />
						Randomize values
					</Button>
				</div>
			</div>
		</DemoSection>

		<!-- Line chart -->
		<DemoSection id="line-chart" title="Line chart" badge="New" description="A value over time, drawn in SVG with no charting library. Stepped or straight line, gradient fill, grid and labels that fit the width, a reference line and a live dot on the last point. Several lines with series, each in its colour, with a tooltip that lists them all. The line draws itself in, and again on a new period. Hover, drag with a finger, or focus it and use the arrow keys." :code="lineChartCode">
			<div class="flex flex-col gap-6">
				<Card padding="none">
					<div class="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
						<CardTitle>Chance of yes</CardTitle>
						<div class="flex items-center gap-2">
							<ToggleGroup :model-value="chancePeriod" type="single" highlight size="sm" @update:model-value="selectChancePeriod">
								<ToggleGroupItem value="recent">Recent</ToggleGroupItem>
								<ToggleGroupItem value="all">All</ToggleGroupItem>
							</ToggleGroup>
							<Button variant="secondary" size="sm" @click="addChancePoint">
								<HugeiconsIcon :icon="ChartLineData02Icon" />
								Add a trade
							</Button>
						</div>
					</div>
					<div class="p-3 md:p-5">
						<LineChart :data="visibleChanceHistory" :redraw-key="chancePeriod" curve="step" :min="0" :max="100" :y-ticks="[0, 25, 50, 75, 100]" :reference-line="50" :format-y="formatPercent" aria-label="Chance of yes over time" class="h-64 md:h-80" />
					</div>
				</Card>
				<Card padding="none">
					<div class="border-b border-border px-5 py-4">
						<CardTitle>Daily revenue</CardTitle>
					</div>
					<div class="p-3 md:p-5">
						<LineChart :data="revenueHistory" :format-y="formatEuro" :show-last-point="false" aria-label="Daily revenue over 30 days" class="h-56" />
					</div>
				</Card>
				<Card padding="none">
					<div class="border-b border-border px-5 py-4">
						<CardTitle>Chance of each option</CardTitle>
					</div>
					<div class="p-3 md:p-5">
						<LineChart :series="optionSeries" curve="step" :min="0" :fill="false" :format-y="formatPercent" aria-label="Chance of each option over time" class="h-64 md:h-80" />
					</div>
				</Card>
			</div>
		</DemoSection>

		<!-- Cards -->
		<DemoSection id="cards" title="Cards" badge="Updated" description="Interactive cards lift gently with a soft shadow. Tone variants and InfoCard are available for status surfaces.">
			<div class="flex flex-col gap-4">
				<div class="grid gap-4 md:grid-cols-3">
					<Card v-for="card in [{ icon: Rocket01Icon, title: 'Deployments', text: 'Ship previews for every branch.' }, { icon: ShieldUserIcon, title: 'Access control', text: 'Roles, SSO and audit logs.' }, { icon: Invoice01Icon, title: 'Billing', text: 'Usage-based invoices in any currency.' }]" :key="card.title" interactive>
						<CardHeader>
							<div class="mb-2 flex size-10 items-center justify-center rounded border border-primary/30 text-primary">
								<HugeiconsIcon :icon="card.icon" class="size-5" />
							</div>
							<CardTitle>{{ card.title }}</CardTitle>
							<CardDescription>{{ card.text }}</CardDescription>
						</CardHeader>
					</Card>
				</div>
				<div class="grid gap-4 md:grid-cols-2">
					<Card color="green"><CardContent>All systems operational · 99.99% uptime</CardContent></Card>
					<Card color="yellow"><CardContent>Scheduled maintenance on Sunday at 02:00 UTC</CardContent></Card>
				</div>
				<Card padding="all">
					<p class="text-sm font-semibold text-foreground">Content of your own</p>
					<p class="mt-1 text-xs leading-relaxed text-muted-foreground">With padding="all" the card pads every side, for content that needs no header or footer.</p>
				</Card>
				<InfoCard :icon="PackageIcon" title="What's new" description="A motion system, 20 new components, and a brand-new demo.">
					<template #right>
						<Badge text="Latest" color="green" pulse />
					</template>
				</InfoCard>
			</div>
		</DemoSection>

		<!-- Avatar -->
		<DemoSection id="avatar" title="Avatar" badge="New" description="Images fade in when loaded, initials are generated from names, and status dots pulse." :code="avatarCode">
			<div class="flex flex-col gap-8">
				<div class="flex flex-wrap items-end gap-4">
					<Avatar v-for="(size, index) in ['xs', 'sm', 'md', 'lg', 'xl'] as const" :key="size" :size="size" :status="team[index]!.status">
						<AvatarImage v-if="team[index]!.img" :src="team[index]!.img" :alt="team[index]!.name" />
						<AvatarFallback :name="team[index]!.name" />
					</Avatar>
					<Avatar size="xl" shape="square">
						<AvatarFallback name="Vintage UI" />
					</Avatar>
				</div>
				<div class="flex flex-wrap items-center gap-8">
					<AvatarGroup :max="4">
						<Avatar v-for="member in team" :key="member.name">
							<AvatarImage v-if="member.img" :src="member.img" :alt="member.name" />
							<AvatarFallback :name="member.name" />
						</Avatar>
					</AvatarGroup>
					<span class="text-xs text-muted-foreground">{{ team.length }} teammates are working on this project</span>
				</div>
			</div>
		</DemoSection>

		<!-- YouTube video -->
		<DemoSection id="youtube-video" title="YouTube video" badge="New" description="A light YouTube embed: only a resized WebP thumbnail loads with the page, and the player (privacy-enhanced, no cookies until played) loads when the play button is pressed. Hovering it warms up the connection. Without JavaScript it links to the video on YouTube." :code="youtubeVideoCode">
			<YouTubeVideo video-id="8q8d8sys3Ls" title="Nest comparison: WaKooshi Venus vs Mercury" class="mx-auto max-w-2xl" />
		</DemoSection>

		<!-- Video player -->
		<DemoSection id="video-player" title="Video player" badge="New" description="A video file with the look of the YouTube embed: only its poster loads with the page, and the player loads and plays when the play button is pressed, with WebVTT captions on by default and the length next to the title." :code="videoPlayerCode">
			<VideoPlayer src="/videos/sample.mp4" poster="/videos/sample.webp" captions="/videos/sample.vtt" captions-label="English" title="The 50/30/20 budget" :duration="8" class="mx-auto max-w-2xl" />
		</DemoSection>

		<!-- Badges and chips -->
		<DemoSection id="badges-chips" title="Badges & chips" badge="Updated" description="Badges gain status dots and a live pulse. Removable chips animate out.">
			<div class="flex flex-col gap-6">
				<div class="flex flex-wrap items-center gap-3">
					<Badge text="Neutral" />
					<Badge text="Operational" color="green" dot />
					<Badge text="Degraded" color="yellow" pulse />
					<Badge text="Outage" color="red" pulse />
					<Badge text="Beta" color="blue" :icon="ZapIcon" />
				</div>
				<div class="flex flex-wrap items-center gap-2">
					<TransitionGroup move-class="transition-transform duration-300 ease-spring" enter-active-class="transition-[opacity,scale] duration-300 ease-bounce" enter-from-class="opacity-0 scale-75" leave-active-class="absolute transition-[opacity,scale] duration-200" leave-to-class="opacity-0 scale-75">
						<Chip v-for="chip in chips" :key="chip.id" :text="chip.text" :color="chip.color" @remove="chips = chips.filter(item => item.id !== chip.id)" />
					</TransitionGroup>
					<Button v-if="chips.length < 5" variant="ghost" size="sm" @click="chips = [{ id: 1, text: 'design-system', color: 'gray' }, { id: 2, text: 'motion', color: 'yellow' }, { id: 3, text: 'accessibility', color: 'green' }, { id: 4, text: 'nuxt', color: 'blue' }, { id: 5, text: 'breaking', color: 'red' }]">Reset</Button>
				</div>
			</div>
		</DemoSection>

		<!-- Progress and skeleton -->
		<DemoSection id="progress-skeleton" title="Progress & skeleton" badge="Updated" description="Progress fills with a smooth expo ease, and an indeterminate mode is built in. Skeletons shimmer instead of blinking.">
			<div class="grid gap-8 lg:grid-cols-2">
				<div class="flex flex-col gap-6">
					<ProgressComponent title="Uploading assets" :value="uploadProgress" :max="100" bottom-left-label="design-tokens.zip" :bottom-right-label="uploadProgress >= 100 ? 'Done' : `${uploadProgress}%`" />
					<div class="flex flex-col gap-2">
						<span class="text-xs font-semibold">Indeterminate</span>
						<Progress indeterminate aria-label="Indeterminate" />
					</div>
					<Button variant="secondary" size="sm" class="self-start" @click="advanceProgress">
						{{ uploadProgress >= 100 ? 'Restart' : 'Advance' }}
					</Button>
				</div>

				<div class="flex flex-col gap-4">
					<div class="flex items-center gap-3">
						<Switch id="demo-loaded" v-model="contentLoaded" />
						<label for="demo-loaded" class="text-xs font-semibold">Content loaded</label>
					</div>
					<Transition mode="out-in" enter-active-class="transition-[opacity,filter] duration-300" enter-from-class="opacity-0 blur-sm" leave-active-class="transition-opacity duration-150" leave-to-class="opacity-0">
						<div v-if="!contentLoaded" key="skeleton" class="flex items-center gap-4 rounded border border-border p-4">
							<Skeleton circle class="size-12" />
							<div class="flex flex-1 flex-col gap-1">
								<span class="text-sm font-semibold"><Skeleton text class="w-2/3" /></span>
								<span class="text-xs"><Skeleton text /><Skeleton text class="w-4/5" /></span>
							</div>
						</div>
						<div v-else key="content" class="flex items-center gap-4 rounded border border-border p-4">
							<Avatar size="lg"><AvatarImage :src="team[0]!.img" /><AvatarFallback name="Ada Lovelace" /></Avatar>
							<div class="flex flex-col gap-1">
								<span class="text-sm font-semibold">Ada Lovelace</span>
								<span class="text-xs text-muted-foreground">Wrote the first algorithm intended to be carried out by a machine.</span>
							</div>
						</div>
					</Transition>
				</div>
			</div>
		</DemoSection>

		<!-- Data list -->
		<DemoSection id="data-list" title="Data list" description="Compact key-value rows for detail panels.">
			<DataList class="max-w-lg">
				<DataListItem>
					<DataListLabel>Customer</DataListLabel>
					<DataListValue>Ada Lovelace</DataListValue>
				</DataListItem>
				<DataListItem>
					<DataListLabel>Plan</DataListLabel>
					<DataListValue><Badge text="Enterprise" color="yellow" /></DataListValue>
				</DataListItem>
				<DataListItem>
					<DataListLabel>Monthly revenue</DataListLabel>
					<DataListValue><AnimatedNumber :value="4200" :format-options="{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }" /></DataListValue>
				</DataListItem>
				<DataListItem>
					<DataListLabel>Renewal</DataListLabel>
					<DataListValue>March 14, 2027</DataListValue>
				</DataListItem>
			</DataList>
		</DemoSection>

		<!-- List -->
		<DemoSection id="list" title="List" badge="New" description="Grouped rows like the lists of the phone settings: links with a chevron, buttons with a value, rows holding a control, badges and destructive actions." :code="listCode">
			<div class="flex max-w-lg flex-col gap-6">
				<ListGroup title="Your activity">
					<ListRow label="Favourites" :icon="FavouriteIcon" icon-tile to="/components/data-display#list" />
					<ListRow label="Notifications" :icon="Notification03Icon" icon-tile to="/components/data-display#list" :badge="3" />
				</ListGroup>
				<ListGroup title="Preferences" hint="Saved as soon as they change.">
					<ListRow label="Language" :icon="GlobeIcon" value="English" action @click="showMessageToast({ message: 'Opens the language picker', type: 'info' })" />
					<ListRow label="Email notifications" :icon="Mail01Icon" label-for="demo-list-emails">
						<template #trailing>
							<Switch id="demo-list-emails" v-model="listEmails" />
						</template>
					</ListRow>
					<ListRow label="Delete account" :icon="Delete02Icon" action danger @click="showMessageToast({ message: 'Asks for a confirmation', type: 'info' })" />
				</ListGroup>

				<!-- A description, a value that wraps, and content under the label -->
				<ListGroup title="Device" hint="A row can hold a slider, a field or a meter under its label.">
					<ListRow label="Rotate all scenes" description="One after the other, every 20 seconds" :icon="ZapIcon" action @click="showMessageToast({ message: 'Opens the scene picker', type: 'info' })" />
					<ListRow label="Hostname" :icon="Link04Icon" value="gizmo-reolink-switch.local" wrap-value />
					<ListRow label="Brightness" :icon="Sun03Icon" :value="`${listBrightness[0]}%`">
						<Slider v-model="listBrightness" thumb-label="Brightness" />
					</ListRow>
				</ListGroup>
			</div>
		</DemoSection>
	</div>
</template>