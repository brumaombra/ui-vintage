// Curated metadata for COMPONENTS.md. Every package.json entry point needs an entry here
// (the generator fails otherwise). Props, events, slots, and exports are read from the source.

export const categories = [
	{ id: 'actions', title: 'Actions', description: 'Buttons, segmented controls, menus, and keyboard hints.' },
	{ id: 'forms', title: 'Forms', description: 'Inputs, pickers, and form layout. Text-like controls share the `uv-field` focus ring and shake on `aria-invalid`.' },
	{ id: 'data', title: 'Data display', description: 'Surfaces, tables, stats, and status indicators.' },
	{ id: 'navigation', title: 'Navigation', description: 'Tabs, steps, pagination, disclosures, and sidebars.' },
	{ id: 'overlays', title: 'Overlays', description: 'Modals, sheets, and floating surfaces built on Reka UI.' },
	{ id: 'feedback', title: 'Feedback', description: 'Toasts, promise-based dialogs, the busy overlay, alerts, and empty or loading states. The runtime flows mount themselves lazily, so no component needs to be placed in the app.' },
	{ id: 'layout', title: 'Layouts and app shell', description: 'Application shells, page headers, error pages, and theme or language controls.' },
	{ id: 'content', title: 'Content and blog', description: 'Components for Nuxt Content pages and a complete blog.' },
	{ id: 'utilities', title: 'Utilities and types', description: 'Helpers shared by the components.' }
];

export const entries = {
	/*********************** Actions ***********************/

	'button': {
		category: 'actions',
		description: 'Button with primary, secondary, ghost, link, and tone variants. Spring press feedback and a `loading` state that keeps the width stable. Give it a `to` to make it a navigation button (a localized link, external URLs work too), and a `count` to show a notification badge on its corner.',
		example: `
<Button variant="secondary" size="sm" :loading="saving" @click="save">
    <HugeiconsIcon :icon="SaveIcon" />
    Save changes
</Button>

<Button to="/pricing" variant="secondary">
    Pricing
</Button>

<Button variant="secondary" size="icon" :count="unread" aria-label="Notifications">
    <HugeiconsIcon :icon="Notification01Icon" />
</Button>`
	},
	'action-bar': {
		category: 'actions',
		description: 'Row of action buttons that turns into a full-width bar of equal tiles (icon above the label) on mobile, like an app toolbar.',
		example: `
<ActionBar>
    <Button variant="secondary">
        <HugeiconsIcon :icon="Edit01Icon" />
        Edit
    </Button>
    <Button variant="secondary">
        <HugeiconsIcon :icon="Share08Icon" />
        Share
    </Button>
</ActionBar>`
	},
	'toggle-group': {
		category: 'actions',
		description: 'Segmented control (`type="single"`, with a sliding indicator) or multi-select toggle group, plus a standalone `Toggle`.',
		example: `
<ToggleGroup v-model="view" type="single" highlight>
    <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
    <ToggleGroupItem value="list">List</ToggleGroupItem>
</ToggleGroup>`
	},
	'dropdown-menu': {
		category: 'actions',
		description: 'Menu of actions with items, checkbox and radio items, labels, shortcuts, destructive items, and submenus.',
		example: `
<DropdownMenu>
    <DropdownMenuTrigger as-child>
        <Button variant="secondary">Account</Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
        <DropdownMenuLabel>My account</DropdownMenuLabel>
        <DropdownMenuItem @select="openProfile">Profile <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut></DropdownMenuItem>
        <DropdownMenuCheckboxItem v-model="showStatusBar">Status bar</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" @select="logout">Log out</DropdownMenuItem>
    </DropdownMenuContent>
</DropdownMenu>`
	},
	'kbd': {
		category: 'actions',
		description: 'Keycaps for keyboard shortcuts. In `KbdGroup`, `mod` renders ⌘ on macOS and Ctrl elsewhere.',
		example: `
<KbdGroup :keys="['mod', 'k']" />
<Kbd>Esc</Kbd>`
	},
	'support-button': {
		category: 'actions',
		description: 'Patreon and Ko-fi buttons with the official marks, in five looks: `outline` (default, a secondary button with a brand tile), `split` (a brand stripe on the left edge), `solid` (official brand colors), `classic` (black Patreon, blue Ko-fi), and `card` (title, description, and an arrow, for support sections). `icon-only` works with every look but the card. Give it a `username` to link the creator page, or an `href`; it opens in a new tab.',
		example: `
<SupportButton platform="patreon" username="brumaombra" />
<SupportButton platform="kofi" username="brumaombra" variant="split" />
<SupportButton platform="kofi" username="brumaombra" variant="card" />
<SupportButton platform="patreon" username="brumaombra" variant="solid" size="sm" icon-only />`
	},
	'text-link': {
		category: 'actions',
		description: 'Inline text link for an internal path (localized with `NuxtLinkLocale`) or an external URL.'
	},
	'load-more-button': {
		category: 'actions',
		description: '"Load more" button for the end of a list: full width on phones, centered from `md` up, with its own space above it (16px, 24px from `md`), a built-in busy state and localized labels. Place it right after the list, with no wrapper.'
	},

	/*********************** Forms ***********************/

	'input': {
		category: 'forms',
		description: 'Text input with `v-model`. Set `aria-invalid` to show the error state.'
	},
	'textarea': {
		category: 'forms',
		description: 'Auto-growing textarea with `v-model` (uses `field-sizing: content`).'
	},
	'label': {
		category: 'forms',
		description: 'Accessible form label (Reka `Label`).'
	},
	'field': {
		category: 'forms',
		description: 'Form layout primitives: label, description, error list, groups, and fieldsets. `FieldError` accepts strings or `{ message }` objects and hides itself when empty.',
		example: `
<Field>
    <FieldLabel for="email">Email</FieldLabel>
    <FieldContent>
        <Input id="email" v-model="email" :aria-invalid="!!emailError || undefined" />
        <FieldError :errors="[emailError]" />
        <FieldDescription>We will send the invite here.</FieldDescription>
    </FieldContent>
</Field>`
	},
	'select': {
		category: 'forms',
		description: 'Styled Reka select. `SelectValueContent` and `SelectItemContent` render an icon, label, and description; the default slot of `SelectItemContent` replaces the icon with any leading visual, such as a `LanguageFlag`.',
		example: `
<Select v-model="region">
    <SelectTrigger class="w-full">
        <SelectValueContent placeholder="Choose a region" :label="selectedRegion?.label" />
    </SelectTrigger>
    <SelectContent>
        <SelectItem v-for="option in regions" :key="option.value" :value="option.value" :text-value="option.label">
            <SelectItemContent :icon="option.icon" :label="option.label" :description="option.description" />
        </SelectItem>
    </SelectContent>
</Select>`
	},
	'native-select': {
		category: 'forms',
		description: 'Native `<select>` with the field style of `Input` (height, padding, background, focus ring, `aria-invalid` shake), for simple or mobile-first forms. `size="sm"` makes it shorter, like the small `Input`.',
		example: `
<NativeSelect id="team-size" v-model="teamSize" class="w-full">
    <NativeSelectOption value="" disabled>Pick a range</NativeSelectOption>
    <NativeSelectOption value="small">Up to 50 people</NativeSelectOption>
</NativeSelect>`
	},
	'combobox': {
		category: 'forms',
		description: 'Searchable select. Use `ComboboxSelect` for the common case (single or `multiple`, rich options); the other parts compose custom comboboxes.',
		example: `
<ComboboxSelect v-model="framework" :options="[{ value: 'nuxt', label: 'Nuxt', description: 'The Vue framework' }]" placeholder="Search frameworks" />
<ComboboxSelect v-model="stack" :options="options" multiple placeholder="Pick your stack" />`
	},
	'multi-select': {
		category: 'forms',
		description: 'Select for several options of a short list, such as filters. The field shows the first picked label and a `+N` count of the others (the placeholder when nothing is picked); each row has a check box, the list stays open while picking and ends with a Clear row (`clearable`, on by default). `v-model` is the array of picked `value`s, in any order. For a long list that needs search, use `ComboboxSelect` with `multiple`.',
		example: `
<MultiSelect v-model="filters" :options="[{ value: 'plan', label: 'A savings plan' }, { value: 'web', label: 'A web platform' }]" placeholder="All brokers" />
<MultiSelect v-model="topics" :options="topicOptions" :icon="FilterHorizontalIcon" size="sm" />`
	},
	'checkbox': {
		category: 'forms',
		description: 'Checkbox with a self-drawing check mark. `v-model` accepts `true`, `false`, or `\'indeterminate\'`. To pick several items from a list, use `CheckboxCard` rows (icon, label, description, the checkbox on the right; a tap anywhere on the card toggles it) inside a `CheckboxGroup`, whose `v-model` is the array of checked `value`s. A `CheckboxCard` on its own takes a boolean `v-model`. The `icon` slot of a card replaces its icon tile with your own visual, centered in the same 36px (an `Avatar` with `size="sm"`, a `LanguageFlag` with `size="lg"`, or a 32px logo), and a list of cards sits closer together than plain checkboxes.',
		example: `
<Checkbox id="terms" v-model="accepted" />
<Label for="terms">I accept the terms</Label>

<CheckboxGroup v-model="addons">
    <CheckboxCard value="backups" label="Daily backups" description="Kept for 30 days" :icon="Database01Icon" />
    <CheckboxCard value="sso" label="Single sign-on" description="Enterprise only" disabled />
</CheckboxGroup>`
	},
	'radio-group': {
		category: 'forms',
		description: 'Radio group with plain items or selectable `RadioGroupCard` rows (icon, label, description). The `icon` slot of a card replaces its icon tile with your own visual, centered in the same 36px (a `LanguageFlag` with `size="lg"`, or a 32px logo), and a list of cards sits closer together than plain radios.',
		example: `
<RadioGroup v-model="plan">
    <RadioGroupCard value="pro" label="Pro" description="Unlimited projects" :icon="Rocket01Icon" />
    <RadioGroupCard value="team" label="Team" description="SSO and audit logs" />
</RadioGroup>`
	},
	'switch': {
		category: 'forms',
		description: 'On/off switch with `v-model` (boolean). Each flip plays a light haptic tap on phones (`:haptic="false"` turns it off).'
	},
	'slider': {
		category: 'forms',
		description: 'Range slider. `v-model` is an array, one value per thumb (`[50]` or `[20, 80]`).'
	},
	'number-field': {
		category: 'forms',
		description: 'Numeric input with increment and decrement buttons, bounds, and `Intl` formatting (`format-options`). Each step of the buttons plays a light haptic tap on phones (`:haptic="false"` turns it off).',
		example: `
<NumberField v-model="seats" :min="1" :max="50" />
<NumberField v-model="price" :step="0.1" :format-options="{ style: 'currency', currency: 'EUR' }" />`
	},
	'pin-input': {
		category: 'forms',
		description: 'One-time code input. Pass `length` to render the cells automatically; `v-model` is an array of characters.',
		example: `
<PinInput v-model="code" :length="6" otp type="number" :separator-after="2" :invalid="codeInvalid" @complete="verify" />`
	},
	'tags-input': {
		category: 'forms',
		description: 'Free-text tags input. Without a default slot it renders the tags from `v-model` and an input automatically.',
		example: `
<TagsInput v-model="skills" placeholder="Add a skill..." />`
	},
	'calendar': {
		category: 'forms',
		description: 'Month calendar (Reka) working with `@internationalized/date` values. Usually used through `DatePicker` or `InlineDatePicker`; `fluid` makes the days fill the width, large enough to tap.'
	},
	'inline-date-picker': {
		category: 'forms',
		description: 'Always open month calendar whose days fill the width, for sheets and cards. `v-model` is a JavaScript `Date` (midnight of the picked day) or `null`; `min-date` and `max-date` limit the days. Tapping the month title opens a grid of years (12 per page), then of months, to jump far ahead or back without paging month by month.',
		example: `
<InlineDatePicker v-model="day" :min-date="new Date()" />`
	},
	'date-picker': {
		category: 'forms',
		description: 'A field that opens the always open calendar (`inline-date-picker`): in a popover under it on larger screens, in a sheet from the bottom on phones. Picking a day closes it. `v-model` is a JavaScript `Date` (midnight) or `null`; `min-date` and `max-date` bound the days; the date shows in the vue-i18n locale.',
		example: `
<DatePicker v-model="birthday" :max-date="new Date()" />`
	},
	'date-time-picker': {
		category: 'forms',
		description: 'A field that opens the calendar and the time wheels (`inline-date-picker` and `time-wheel`): in a popover on larger screens, in a sheet from the bottom on phones. The pick applies with confirm, which waits for a day inside `min-date` and `max-date`. `v-model` is a JavaScript `Date` or `null`; `minute-step` sets the minutes offered (5 by default).',
		example: `
<DateTimePicker v-model="closesAt" :min-date="new Date()" />`
	},
	'time-picker': {
		category: 'forms',
		description: 'A field that opens the time wheels (`time-wheel`): in a popover on larger screens, in a sheet from the bottom on phones. `v-model` is an `HH:mm` string, set as the wheels turn (noon when the picker opens without a value); `minute-step` sets the minutes offered (5 by default).',
		example: `
<TimePicker v-model="reminder" :minute-step="15" />`
	},
	'time-wheel': {
		category: 'forms',
		description: 'Hours and minutes on two scrolling wheels, picked by scrolling, tapping, or the arrow, page, home and end keys (each wheel is a spinbutton). `v-model` is an `HH:mm` string; `minute-step` sets the minutes offered (5 by default). Each value that reaches the band plays a light haptic tap on phones, while scrolling only on Android (`:haptic="false"` turns it off).',
		example: `
<TimeWheel v-model="time" :minute-step="5" />`
	},
	'file-dropzone': {
		category: 'forms',
		description: 'Drag-and-drop file picker with type, size, and count limits, a rejection event, and an animated file list. `v-model` is a `File[]`.',
		example: `
<FileDropzone v-model="files" accept="image/*,.pdf" :max-size="5 * 1024 * 1024" :max-files="4" @reject="onReject" />`
	},
	'switch-form-component': {
		category: 'forms',
		description: 'Card row with a label, description, and switch, for settings pages.'
	},
	'slider-form-component': {
		category: 'forms',
		description: 'Card with a label, description, value badge, and single-value slider (`v-model` is a number).'
	},

	/*********************** Data display ***********************/

	'card': {
		category: 'data',
		description: 'Surface container with header, title, description, content, footer, and action slots. `interactive` adds a gentle hover lift with a stronger shadow; `color` switches to a tone surface. For content that spaces itself, placed straight in the card with no header or content slots, use `padding="all"` (20px on every side, 24px from `md`) instead of adding padding classes; `padding="none"` is for sections that run edge to edge.',
		example: `
<Card interactive>
    <CardHeader>
        <CardTitle>Deployments</CardTitle>
        <CardDescription>Ship previews for every branch.</CardDescription>
    </CardHeader>
    <CardContent>...</CardContent>
</Card>`
	},
	'data-table': {
		category: 'data',
		description: 'Typed data table with client-side sorting (animated rows), row selection, skeleton loading, empty state, and `cell-<key>` / `header-<key>` slots. Set `manual-sort` to sort on the server.',
		example: `
<DataTable v-model:selected="selected" v-model:sort="sort" :columns="columns" :rows="customers" selectable :loading="loading">
    <template #cell-status="{ row }">
        <Badge :text="row.status" color="green" dot />
    </template>
</DataTable>`
	},
	'table': {
		category: 'data',
		description: 'Low-level table parts (header, body, row, cell, caption, footer, empty row) for fully custom tables.'
	},
	'data-list': {
		category: 'data',
		description: 'Key-value rows for detail panels.'
	},
	'list': {
		category: 'data',
		description: 'Grouped list of rows, like the lists of the phone settings: a `ListGroup` (title, rows in one card, note) of `ListRow`s. A row is a link (`to`, localized), a button (`action`, emits `click`), or a plain row holding a control in its `trailing` slot (point `label-for` at its id); it shows an icon (plain, or in a tile with `icon-tile`), a `description` under the label, a value (cut off, or whole with `wrap-value`), a badge, and a chevron when it opens something. Its default slot holds content under the label line, the full width of the row (a `Slider`, an `Input`, a `Progress`), outside the link or button of the row. `danger` colors a destructive action.',
		example: `
<ListGroup title="Preferences" hint="Saved as soon as they change.">
    <ListRow label="Favourites" :icon="FavouriteIcon" icon-tile to="/favourites" :badge="3" />
    <ListRow label="Language" :icon="GlobeIcon" value="English" action @click="openLanguages" />
    <ListRow label="Email notifications" :icon="Mail01Icon" label-for="emails">
        <template #trailing><Switch id="emails" v-model="emails" /></template>
    </ListRow>
    <ListRow label="Delete account" :icon="Delete02Icon" action danger @click="confirmDelete" />
</ListGroup>`
	},
	'line-chart': {
		category: 'data',
		description: 'Line chart of a value over time, drawn in SVG (no charting library). Straight or stepped line with a gradient fill, a dashed grid with value labels, time labels that fit the width, an optional reference line, and a live dot on the last point. Hover, drag with a finger, or use the arrow keys to show a tooltip, which fades in and glides from point to point; replace it with the `tooltip` slot. The line draws itself from left to right when the chart appears, and again when `redrawKey` changes (pass the selected period): other data updates, like live ones, change it in place. `animate: false` (or reduce motion) shows it at once. For several lines, pass `series` (`{ key, label, color, data }[]`) instead of `data`: each line is drawn in its colour (any CSS colour; the chart colours of the theme in turn when left out) with its own fill (`fill: false` for many lines) and a still dot on its last point, and the tooltip lists the value of every line at the hovered time, the highest first (a line is left out before its first point and after its last, so a line of a single point shows only at its time); the `tooltip` slot gets them as `values`, and its `point` is the hovered time with the highest value (with `data`, the point itself, as given). The elements of each series carry its key in `data-series`, and `data-state` on `line-chart-series` says whether the lines are `drawing`, `drawn` or `faded`. `timeZone` sets the time zone of the default date formats. Give it a height with `class` (`h-72` by default).',
		example: `
<LineChart :data="history" :redraw-key="period" curve="step" :min="0" :max="100" :y-ticks="[0, 25, 50, 75, 100]" :reference-line="50"
    :format-y="value => \`\${Math.round(value)}%\`" aria-label="Chance of yes over time" class="h-64 md:h-80">
    <template #tooltip="{ point }">
        <p>{{ point[1] }}%</p>
    </template>
</LineChart>

<LineChart :series="[
    { key: 'ada', label: 'Ada', color: 'var(--chart-1)', data: adaHistory },
    { key: 'alan', label: 'Alan', color: 'var(--chart-2)', data: alanHistory }
]" curve="step" :min="0" :fill="false" :format-y="value => \`\${Math.round(value)}%\`" aria-label="Chance of each option" class="h-64" />`
	},
	'single-value-card': {
		category: 'data',
		description: 'KPI card. Numeric values count up and tween on change; optional trend badge and description.',
		example: `
<SingleValueCard label="Revenue" :value="48290" :icon="Money03Icon" :trend="12.4" trend-label="vs last month"
    :format-options="{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }" />`
	},
	'stat-strip': {
		category: 'data',
		description: 'Compact row of stats in one bordered strip, each with an optional icon. Numeric values count up like `AnimatedNumber`.',
		example: `
<StatStrip :items="[
    { icon: News01Icon, value: 6, label: 'posts' },
    { icon: FolderLibraryIcon, value: 5, label: 'categories' },
    { icon: Tag01Icon, value: 11, label: 'tags' }
]" />`
	},
	'animated-number': {
		category: 'data',
		description: 'Number that counts up on mount and tweens to new values, formatted with `Intl.NumberFormat`.'
	},
	'info-card': {
		category: 'data',
		description: 'Horizontal card with an icon, title, description, and a `right` slot for actions or badges.'
	},
	'avatar': {
		category: 'data',
		description: 'Avatar with image, generated initials (`AvatarFallback name`), sizes, shapes, and status dots. `AvatarGroup` stacks avatars with a `+N` overflow.',
		example: `
<AvatarGroup :max="3">
    <Avatar v-for="user in users" :key="user.id" status="online">
        <AvatarImage :src="user.avatar" :alt="user.name" />
        <AvatarFallback :name="user.name" />
    </Avatar>
</AvatarGroup>`
	},
	'badge': {
		category: 'data',
		description: 'Small status label in five tones, with an optional icon, `dot`, or pulsing `pulse` indicator. `size="sm"` makes it smaller, `size="responsive"` only on phones.',
		example: `
<Badge text="Operational" color="green" pulse />
<Badge text="Yes" color="green" size="responsive" />`
	},
	'chip': {
		category: 'data',
		description: 'Removable tag that emits `remove`.'
	},
	'progress': {
		category: 'data',
		description: 'Progress bar (`v-model` 0 to `max`) with an `indeterminate` mode.'
	},
	'progress-component': {
		category: 'data',
		description: 'Progress bar with a title, a value/max readout, and optional bottom labels.'
	},
	'skeleton': {
		category: 'data',
		description: 'Shimmering loading placeholder. Size and shape it with classes; `circle` for avatars, `text` for a line of text (an inline span as tall as the surrounding text, with half the corner radius, so it can sit in a paragraph and keeps its line height).',
		example: `
<p class="text-sm"><Skeleton text class="w-40" /></p>
<Skeleton class="h-24" />`
	},
	'separator': {
		category: 'data',
		description: 'Horizontal or vertical divider.'
	},
	'scroll-area': {
		category: 'data',
		description: 'Scroll container with custom scrollbars.'
	},
	'card-grid': {
		category: 'data',
		description: 'Responsive grid of cards with built-in loading, empty, and load-more states. Render each item in the `card` slot. `gap` sets the space between the cards (`sm`, `default`, `lg`), always less than the page padding on phones.'
	},

	/*********************** Navigation ***********************/

	'tabs': {
		category: 'navigation',
		description: 'Tabs with a sliding active indicator (horizontal or vertical) and animated panels. The panels sit 12px below the list on phones and 24px from `md` up (16px from the side when vertical).',
		example: `
<Tabs default-value="overview">
    <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
    </TabsList>
    <TabsContent value="overview">...</TabsContent>
    <TabsContent value="settings">...</TabsContent>
</Tabs>`
	},
	'stepper': {
		category: 'navigation',
		description: 'Step indicator for wizards. `SimpleStepper` renders a whole stepper from a `steps` array; the other parts compose custom layouts.',
		example: `
<SimpleStepper v-model="step" :steps="[{ title: 'Account' }, { title: 'Billing', description: 'Pick a plan' }, { title: 'Launch' }]" />`
	},
	'pagination': {
		category: 'navigation',
		description: 'Pagination controls. `SimplePagination` covers the common case; the parts compose custom layouts.',
		example: `
<SimplePagination v-model:page="page" :total="240" :items-per-page="20" />`
	},
	'accordion': {
		category: 'navigation',
		description: 'Single expandable card with a title and optional icon. Uncontrolled (`initially-expanded`) or controlled (`v-model:open`).',
		example: `
<Accordion title="What is UI Vintage?" :icon="InformationCircleIcon" initially-expanded>
    <p>A source-published Nuxt component library.</p>
</Accordion>`
	},
	'collapsible': {
		category: 'navigation',
		description: 'Show or hide content with an animated height (`v-model:open`).'
	},
	'breadcrumb': {
		category: 'navigation',
		description: 'Breadcrumb trail parts: list, item, link, current page, separator, and ellipsis.'
	},
	'sidebar': {
		category: 'navigation',
		description: 'Low-level sidebar system (provider, collapsible desktop sidebar, mobile sheet, menus, `useSidebar`). Prefer `dashboard-shell`, which composes it.'
	},
	'bottom-nav': {
		category: 'navigation',
		description: 'Bottom navigation for phones, fixed to the bottom edge and hidden from the `md` breakpoint. Each item is an icon and a label; mark the current page with `active` and the main action with `primary` (a primary icon button, its label for screen readers). Item `to` paths are localized. In a dashboard, pass the items to `DashboardShell` (`bottom-nav-items`) instead of placing it yourself.',
		example: `
<BottomNav :items="[
    { id: 'home', label: 'Home', icon: Home01Icon, to: '/', active: true },
    { id: 'create', label: 'Create', icon: Add01Icon, to: '/create', primary: true },
    { id: 'profile', label: 'Profile', icon: UserCircleIcon, to: '/profile' }
]" />`
	},

	/*********************** Overlays ***********************/

	'dialog': {
		category: 'overlays',
		description: 'Modal dialog. `DialogContent` accepts `show-close-button`; use `DialogScrollContent` for long content.',
		example: `
<Dialog>
    <DialogTrigger as-child>
        <Button>Edit profile</Button>
    </DialogTrigger>
    <DialogContent show-close-button>
        <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile.</DialogDescription>
        </DialogHeader>
        ...
        <DialogFooter>
            <DialogClose as-child><Button variant="secondary">Cancel</Button></DialogClose>
        </DialogFooter>
    </DialogContent>
</Dialog>`
	},
	'alert-dialog': {
		category: 'overlays',
		description: 'Modal that requires an explicit choice. For simple confirmations prefer `showConfirmDialog` from `confirm-dialog`.'
	},
	'responsive-dialog': {
		category: 'overlays',
		description: 'One dialog for every screen: a sheet from the bottom on phones, and on larger screens a centered dialog (`desktop="dialog"`, the default, for short content) or a panel on the right (`desktop="panel"`, for long or scrolling content). It brings the header with the title and close, the content that scrolls and a `footer` slot that stays in view (put the main action first: it goes on top in the sheet and the panel, where the buttons are full width, and rightmost in the dialog). `v-model:open`; `size` sets the width of the dialog; the slots get the current `mode` (`sheet`, `dialog` or `panel`). The focus moves to the dialog, not its first field, so phones do not open the keyboard over it; once a field is tapped, the sheet moves above the keyboard and keeps the field in view.',
		example: `
<ResponsiveDialog v-model:open="open" title="Resolve market" description="Pick the final outcome.">
    <Textarea v-model="notes" />
    <template #footer>
        <Button variant="primary" @click="resolve">Resolve</Button>
    </template>
</ResponsiveDialog>`
	},
	'sheet': {
		category: 'overlays',
		description: 'Side panel that slides in from `top`, `right`, `bottom`, or `left`.',
		example: `
<Sheet>
    <SheetTrigger as-child><Button variant="secondary">Settings</Button></SheetTrigger>
    <SheetContent side="right">
        <SheetHeader>
            <SheetTitle>Settings</SheetTitle>
            <SheetDescription>Workspace preferences.</SheetDescription>
        </SheetHeader>
    </SheetContent>
</Sheet>`
	},
	'popover': {
		category: 'overlays',
		description: 'Floating panel anchored to a trigger.'
	},
	'tooltip': {
		category: 'overlays',
		description: 'Hover and focus hint. Wrap the app (or layout) in `TooltipProvider` once; `DashboardShell` already provides one.',
		example: `
<Tooltip>
    <TooltipTrigger as-child><Button variant="ghost" size="icon">?</Button></TooltipTrigger>
    <TooltipContent side="right">Helpful hint</TooltipContent>
</Tooltip>`
	},
	'hover-card': {
		category: 'overlays',
		description: 'Rich preview shown on hover (for example a user profile behind a link).'
	},
	'command': {
		category: 'overlays',
		description: 'Command palette list with filtering. A string `value` on `CommandItem` adds search keywords. Use `CommandDialog` for a modal palette.',
		example: `
<CommandDialog v-model:open="open">
    <CommandInput placeholder="Search..." />
    <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Pages">
            <CommandItem value="settings preferences" @select="go('/settings')">Settings</CommandItem>
        </CommandGroup>
    </CommandList>
</CommandDialog>`
	},

	/*********************** Feedback ***********************/

	'cookie-consent': {
		category: 'feedback',
		description: 'Cookie consent banner fixed to the bottom of the page, shown in the browser until the visitor accepts or declines. The choice is saved in `localStorage` under `storage-key`; `useCookieConsent(storageKey)` shares it, so optional scripts (analytics, ads) can wait for `consent.value === "granted"` and a settings page can call `reset()` to ask again. Texts have translated defaults, `policy-to` adds a link to the cookie policy.',
		example: `
<CookieConsent storage-key="analyticsConsent" policy-to="/cookie-policy" @accept="loadAnalytics" />

<script setup>
const { consent, reset } = useCookieConsent('analyticsConsent');
watch(consent, value => value === 'granted' && loadAnalytics(), { immediate: true });
</script>`
	},
	'message-toast': {
		category: 'feedback',
		description: 'Stacked toasts (hover to expand and pause, swipe to dismiss) with titles and actions. `showMessageToast` returns an id for `closeMessageToast(id)`; `duration: 0` keeps a toast open.',
		exampleLang: 'ts',
		example: `
showMessageToast({ title: 'Saved', message: 'Your changes are live.', type: 'success' });

const id = showMessageToast({ message: 'Publishing...', type: 'info', duration: 0, dismissible: false });
closeMessageToast(id);`
	},
	'confirm-dialog': {
		category: 'feedback',
		description: 'Promise-based confirmation dialog. Resolves to `true` or `false`; an async `onConfirm` shows a spinner on the confirm button until it settles.',
		exampleLang: 'ts',
		example: `
const confirmed = await showConfirmDialog({
    title: 'Delete project?',
    message: 'This action cannot be undone.',
    confirmText: 'Delete',
    confirmButtonType: 'red',
    onConfirm: () => api.deleteProject(id)
});`
	},
	'message-dialog': {
		category: 'feedback',
		description: 'Promise-based message dialog for success, info, warning, and error messages.',
		exampleLang: 'ts',
		example: `
await showMessageDialog({ type: 'success', message: 'Your account is verified.' });`
	},
	'haptics': {
		category: 'feedback',
		description: 'Haptic feedback for taps that matter: `haptic(\'tap\' | \'success\' | \'error\')`, or `useHaptics()` in components. It vibrates on Android and plays the Taptic Engine tick of a hidden native switch on iOS 18 and later; it does nothing on desktop, on the server, before the first user interaction and when `setHapticsEnabled(false)`. Call it in the handler of the user\'s tap: iOS only plays the taps of a user action, so a feedback after an `await` (like `success()` once a request answers) may stay silent there, while Android still plays it. Use it sparingly (a prediction placed, a toggle), not on every button. `Switch`, `NumberField` and `TimeWheel` already play their own taps.',
		exampleLang: 'ts',
		example: `
const { tap, success, error } = useHaptics();

// Tap when the user presses, then tell the result (after the await, Android only)
const handleSubmit = async () => {
	tap();
	const isSaved = await save();
	if (isSaved) {
		success();
	} else {
		error();
	}
};

// Follow a setting of the user
setHapticsEnabled(user.hapticsEnabled);`
	},
	'busy-indicator': {
		category: 'feedback',
		description: 'Global busy overlay controlled with `setBusy(show, options)`. By default a card over the dimmed page; `variant: \'fullscreen\'` covers the whole screen, showing the app\'s own animated `mark` component instead of the spinner.',
		exampleLang: 'ts',
		example: `
setBusy(true, { label: 'Generating report...' });
await generateReport();
setBusy(false);

// The whole screen, with the app's own animated logo
setBusy(true, { label: 'Creating...', variant: 'fullscreen', mark: AppLogoMark });`
	},
	'busy': {
		category: 'feedback',
		description: 'Busy overlay component for local use (`show` prop). For a global overlay use `busy-indicator`.'
	},
	'spinner': {
		category: 'feedback',
		description: 'Loading spinner in five sizes; inherits the text color.'
	},
	'alert': {
		category: 'feedback',
		description: 'Inline callout in five tones. Put an icon first, then `AlertTitle` and `AlertDescription`: next to the icon, and on phones the description runs under both, at full width and in a smaller text than the title (without a title it stays next to the icon).',
		example: `
<Alert color="yellow">
    <HugeiconsIcon :icon="Alert02Icon" />
    <AlertTitle>Approaching limit</AlertTitle>
    <AlertDescription>You have used 92% of your build minutes.</AlertDescription>
</Alert>`
	},
	'empty-state-card': {
		category: 'feedback',
		description: 'Empty state with an icon, title, description, and an `action` slot. Falls back to localized default copy.'
	},
	'loading-state-card': {
		category: 'feedback',
		description: 'Loading state card with a spinning icon and localized default copy.'
	},

	/*********************** Layouts ***********************/

	'dashboard-shell': {
		category: 'layout',
		description: 'Complete dashboard layout: collapsible sidebar built from `sidebar-sections`, mobile sheet, sticky topbar, and grid background. Item `to` paths are localized and navigate client-side (`NuxtLinkLocale`). Pass `bottom-nav-items` (the `bottom-nav` items) to give phones a bottom navigation instead of the sidebar: the shell then hides the sidebar button on phones, shows the home link in its place, and keeps the bar\'s height free at the bottom. Without them nothing changes.',
		example: `
<DashboardShell title="Projects" :sidebar-sections="sections">
    <template #topbar-trailing>
        <ThemeSelector />
    </template>
    <slot />
</DashboardShell>`
	},
	'legal-document': {
		category: 'layout',
		description: 'A legal page (terms, privacy, cookies): the title and the date it last changed, "the short version" in a few plain points, then the full text in collapsible sections with an expand-all button. The collapsed text stays in the page, for search engines and the browser\'s search. A section has a `text`, `points` (`{ title, text }`), or both, and an optional `icon`.'
	},
	'pull-to-refresh': {
		category: 'navigation',
		description: 'Pull down at the top of a page to reload its data, like a native app: wrap the page and pass a `refresh` function (awaited). It follows only a downward pull from the very top (sideways swipes like carousels are left alone), resists as it goes, gives a haptic at the threshold, and holds the indicator until the data is back (at least `min-duration`). Only in the installed app by default (`installed-only`), since a browser tab has its own. The default indicator is a spinner; pass your own in the `indicator` slot (it gets `progress`, 1 at the threshold, and `state`: `idle`, `pulling`, `ready` or `refreshing`).'
	},
	'page-header': {
		category: 'layout',
		description: 'Page title row with an optional actions slot, in three sizes.'
	},
	'title-highlight': {
		category: 'content',
		description: 'Highlighted words of a title: the text keeps its color and a bold hand-drawn underline carries the brand orange (orange text is only 2.2:1 on a light background). With `drawDelay` the underline draws itself in that long after the words scroll into view; without it, it is simply there. Without JavaScript or with reduced motion it is shown drawn. `size="sm"` for body text.',
		example: `
<h2 class="text-3xl font-bold">
    How it <TitleHighlight draw-delay="300ms">works</TitleHighlight>
</h2>`
	},
	'reveal-title': {
		category: 'content',
		description: 'Page title whose words appear one after the other (the library fade-up), the last `highlightCount` words as a `TitleHighlight` whose underline draws itself once they are in. It carries the hero title type (`text-4xl md:text-6xl`, bold), so pass only layout classes. Reduced motion shows it at once.',
		example: `
<RevealTitle title="Free calculators for your money" :highlight-count="2" class="mt-6" />`
	},
	'section-title': {
		category: 'layout',
		description: 'Slim section heading over a thin rule, with an optional icon inline before the title in the brand color, a description, and a trailing action (the blog sections use it too). On phones the space below it matches the DashboardShell page padding.',
		example: `
<SectionTitle title="Market FAQ" :icon="HelpCircleIcon" description="Everything about how this market works">
    <template #action>
        <Button variant="ghost" size="sm">View all</Button>
    </template>
</SectionTitle>`
	},
	'error-page': {
		category: 'layout',
		description: 'Branded 404/500 page for `error.vue`, with `toolbar` and `brand` slots and an `action` event.'
	},
	'grid-spotlight': {
		category: 'layout',
		description: 'Decorative layer for a card: a grid tinted with the brand color and a soft glow. Without `corner` the glow follows the mouse over the parent; with `corner` it stays there. Place it as the first child of a `relative overflow-hidden` element; it never blocks clicks. Add `opacity-0 group-hover:opacity-100` to show it only on hover.',
		example: `
<Card class="group relative overflow-hidden">
    <GridSpotlight class="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
    ...
</Card>`
	},
	'background-grid': {
		category: 'layout',
		description: 'Decorative grid background for app shells.'
	},
	'landing': {
		category: 'layout',
		description: 'All landing layout parts in one entry point (shell, navbar, content, section header, footer).'
	},
	'landing-shell': {
		category: 'layout',
		description: 'Landing page frame with `navbar`, `content`, and `footer` slots.'
	},
	'landing-navbar': {
		category: 'layout',
		description: 'Landing navbar with app name or logo, an optional reading progress bar, and a `right` slot. Pass `links` to show them in the bar from the md breakpoint and in a side menu, opened by a button before the logo, on phones.'
	},
	'landing-section-header': {
		category: 'layout',
		description: 'Centered title and subtitle over a landing section, with the last word of the title (the last two when the last one is three letters or less) as a `TitleHighlight`. `drawDelay` makes its underline draw itself in. For a scroll reveal, put the app\'s own attribute on it (for example `data-aos`).',
		example: `
<LandingSectionHeader title="How it works" subtitle="Three steps, no sign-up" draw-delay="300ms" />`
	},
	'landing-content': {
		category: 'layout',
		description: 'Centered content column for landing and blog pages.'
	},
	'landing-footer': {
		category: 'layout',
		description: 'Landing footer with link sections, app description, and author credit.'
	},
	'theme-selector': {
		category: 'layout',
		description: 'Light, dark, and auto theme menu with a circular reveal (View Transitions API). `useTheme()` gives the theme shared by every control of the page and `setTheme` to change it from your own controls (a settings row, a command), so they all stay in sync.',
		example: `
<ThemeSelector />`
	},
	'language-selector': {
		category: 'layout',
		description: 'Language menu with flags. Pass the locale codes; handle `select` to call `setLocale`.'
	},
	'option-picker-dialog': {
		category: 'overlays',
		description: 'Pick one option from a list: a `ResponsiveDialog` (a sheet from the bottom on phones, a dialog on larger screens) holding a `RadioGroup` of `RadioGroupCard`s, the current one checked. Use it whenever an app picks a single item from a list, typically from a `ListRow` that shows the current value with `action`. `v-model` is the picked value and `v-model:open` shows it; `options` are `{ value, label, description?, icon?, disabled? }`. A tap on an option picks it and closes the picker, while the arrow keys change the pick and keep it open. The `icon` slot (it gets the `option`) draws your own visual instead of the icon tile, centered in the same 36px so every card keeps its height: a `LanguageFlag` with `size="lg"`, or a 32px logo (`size-8`).',
		example: `
<ListRow label="Language" :icon="GlobeIcon" :value="languageName" action @click="languageOpen = true" />
<OptionPickerDialog v-model:open="languageOpen" v-model="language" title="Language" :options="languages">
    <template #icon="{ option }"><LanguageFlag :code="option.value" size="lg" /></template>
</OptionPickerDialog>`
	},
	'language-flag': {
		category: 'layout',
		description: 'Flag icons for the supported locales. `size` is `md` (next to a label, the default) or `lg` (32px wide, for the 36px space of an icon tile, like the cards of `OptionPickerDialog`).'
	},

	/*********************** Content ***********************/

	'blog': {
		category: 'content',
		description: 'Complete blog pages and their building blocks. The page components (`BlogIndexPage`, `BlogPostPage`, `BlogCategoriesPage`, `BlogTagsPage`, `BlogPostsPage` for the posts of a category or a tag) render the whole design: the app keeps one thin file per route that queries Nuxt Content, sets the SEO and passes the data and its own copy (titles and descriptions), with the helpers (`slugify`, `normalizeContentPath`, `buildCategoriesFromPosts`, `buildTagsFromPosts`, `sortByStableSeed`) shaping the data. The post page renders the app\'s `ProseHr` content component as divider and has an `after-article` slot for a call to action. The building blocks: an animated hero header, a post header (breadcrumbs, category and tags, title, author line, and featured image), an "In short" box with the `summary` field of the frontmatter (the post page shows it before the table of contents when the post has one), a full-bleed featured carousel, post and category cards, tags, table of contents, reading progress, FAQ, share sidebar, and the content renderer. Scroll entrances use AOS: install `aos` in the app and initialize it (the components carry `data-aos="blur-up"`, and the library stylesheet defines that animation). Without AOS the content simply renders without entrances.'
	},
	'content': {
		category: 'content',
		description: 'Prose components for Nuxt Content (MDC): code blocks highlighted with shiki, terminals, lists, tables, flows, and dividers.'
	},
	'glossary': {
		category: 'content',
		description: 'Complete glossary pages, the index and the page of a term. The app keeps one thin file per route that queries Nuxt Content, sets the SEO and passes the data and its own copy. `GlossaryIndexPage` lists the terms under their letters, with a search (by name, other names or definition, ignoring accents, hyphens and spaces, and kept when the reader comes back from a term) and an A-Z navigation. `GlossaryTermPage` shows a term: its definition in one line, the explanation (the body of the entry), an example, a sticky card with the related terms and the sources (before the posts on phones; one taller than the screen scrolls to its end before it sticks), and the posts that use it, the first 6 with a button that shows them all. Its slots are for the content of the app: `media` under the title (a video), and `facts-start` and `facts` in the card, before and after the related terms, for `GlossaryFactSection`s (a title, then a list of `links` or anything in the slot). The pages live at `/glossary` and `/glossary/<slug>`. Link the terms inside a text with `GlossaryTerm` (`glossary-term`).',
		example: `
<GlossaryIndexPage title="Money words, explained" intro="The terms of every guide, in plain words." :terms="terms" search-placeholder="Search a term, like ETF or inflation" />

<GlossaryTermPage :entry="entry" :related-terms="relatedTerms" :posts="posts" example-title="Worked example">
    <template #facts>
        <GlossaryFactSection title="Projects that use it" :links="[{ to: '/projects/ticker', label: 'Ticker' }]" />
    </template>
</GlossaryTermPage>`
	},
	'glossary-term': {
		category: 'content',
		description: 'A word or two of a text that open a card with their definition, for the terms of a glossary: underlined, with a small book mark. With `to` the words are a real link to the page of the term (localized, so crawlers and readers without JavaScript reach it, and a click with a modifier key opens it in a new tab) and the card ends with a "Read more" button to it; without `to` they only open the card. The slot is the words as they appear in the text, `term` when it is empty.',
		example: `
<p>
    Your savings grow with <GlossaryTerm term="Compound interest" definition="Interest earned on both your money and the interest it already earned." to="/glossary/compound-interest">compound interest</GlossaryTerm>.
</p>`
	},
	'video-player': {
		category: 'content',
		description: 'A video file that keeps the page fast, with the look of `YouTubeVideo`: only its poster loads with the page (lazy unless `priority`), and the player loads when the play button is pressed, then plays at once with its native controls. `captions` adds a WebVTT track, shown by default; set `crossorigin="anonymous"` when the files are on another domain (the captions need it, and that domain must allow the site with CORS). `duration` (seconds) shows the length next to the title. Without JavaScript the button is a link to the video file.',
		example: `
<VideoPlayer src="https://media.example.com/intro.mp4" poster="https://media.example.com/intro.webp" captions="https://media.example.com/intro.vtt" captions-label="English" crossorigin="anonymous" title="The course intro" :duration="35" />`
	},
	'youtube-video': {
		category: 'content',
		description: 'A YouTube video that keeps the page fast: only its thumbnail loads with the page (resized to WebP by Nuxt Image, lazy unless `priority`), and the player loads from the privacy-enhanced youtube-nocookie.com domain when the play button is pressed, then plays at once. Hovering or focusing the button opens the connections to the player beforehand. Without JavaScript the button is a link to the video on YouTube. The module allows `img.youtube.com` in Nuxt Image for the thumbnails; pass `thumbnail` for an image of your own (a video with no HD thumbnail on YouTube). Set `priority` on a video at the top of the page.',
		example: `
<YouTubeVideo video-id="dQw4w9WgXcQ" title="How compound interest works" priority />`
	},

	/*********************** Utilities ***********************/

	'utils': {
		category: 'utilities',
		description: 'Class merging (`cn`) and formatting helpers.'
	},
	'common-types': {
		category: 'utilities',
		description: 'Shared types used in component props.'
	}
};