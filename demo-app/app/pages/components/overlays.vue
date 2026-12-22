<script setup lang="ts">
import { computed, ref } from 'vue';
import Calendar03Icon from '@hugeicons/core-free-icons/Calendar03Icon';
import CommandIcon from '@hugeicons/core-free-icons/CommandIcon';
import Delete02Icon from '@hugeicons/core-free-icons/Delete02Icon';
import Layers01Icon from '@hugeicons/core-free-icons/Layers01Icon';
import Link01Icon from '@hugeicons/core-free-icons/Link01Icon';
import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
import Settings02Icon from '@hugeicons/core-free-icons/Settings02Icon';
import UserIcon from '@hugeicons/core-free-icons/UserIcon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@brumaombra/ui-vintage/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@brumaombra/ui-vintage/avatar';
import { Badge } from '@brumaombra/ui-vintage/badge';
import { Button } from '@brumaombra/ui-vintage/button';
import { Card } from '@brumaombra/ui-vintage/card';
import { Command, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from '@brumaombra/ui-vintage/command';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@brumaombra/ui-vintage/dialog';
import { Field, FieldGroup, FieldLabel } from '@brumaombra/ui-vintage/field';
import { GlossaryTerm } from '@brumaombra/ui-vintage/glossary-term';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@brumaombra/ui-vintage/hover-card';
import { Input } from '@brumaombra/ui-vintage/input';
import { KbdGroup } from '@brumaombra/ui-vintage/kbd';
import { showMessageToast } from '@brumaombra/ui-vintage/message-toast';
import { Popover, PopoverContent, PopoverTrigger } from '@brumaombra/ui-vintage/popover';
import { ResponsiveDialog } from '@brumaombra/ui-vintage/responsive-dialog';
import { LanguageFlag } from '@brumaombra/ui-vintage/language-flag';
import { ListGroup, ListRow } from '@brumaombra/ui-vintage/list';
import { OptionPickerDialog } from '@brumaombra/ui-vintage/option-picker-dialog';
import GlobeIcon from '@hugeicons/core-free-icons/GlobeIcon';
import PaintBoardIcon from '@hugeicons/core-free-icons/PaintBoardIcon';
import Sun03Icon from '@hugeicons/core-free-icons/Sun03Icon';
import Moon02Icon from '@hugeicons/core-free-icons/Moon02Icon';
import ComputerIcon from '@hugeicons/core-free-icons/ComputerIcon';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@brumaombra/ui-vintage/sheet';
import { Switch } from '@brumaombra/ui-vintage/switch';
import { Tooltip, TooltipContent, TooltipTrigger } from '@brumaombra/ui-vintage/tooltip';
import DemoPageHeader from '~/components/demo/DemoPageHeader.vue';
import DemoSection from '~/components/demo/DemoSection.vue';

definePageMeta({ layout: 'dashboard' });

const paletteOpen = useState('demo-palette-open', () => false);
const profileName = ref('Satoshi Nakamoto');
const profileHandle = ref('@satoshi');
const emailNotifications = ref(true);
const sheetSides = ['top', 'right', 'bottom', 'left'] as const;
const responsiveDialogOpen = ref<'dialog' | 'panel' | null>(null); // The responsive dialog open in the demo, with its shape on larger screens

// Option pickers of the demo: a language with flags, and a theme with icons
const openPicker = ref<'language' | 'theme' | null>(null);
const pickerLanguage = ref('it');
const pickerTheme = ref('system');
const pickerLanguages = [
	{ value: 'en', label: 'English' },
	{ value: 'it', label: 'Italiano' },
	{ value: 'fr', label: 'Français' }
];
const pickerThemes = [
	{ value: 'light', label: 'Light', icon: Sun03Icon },
	{ value: 'dark', label: 'Dark', icon: Moon02Icon },
	{ value: 'system', label: 'System', description: 'Follows the device', icon: ComputerIcon }
];
const pickerLanguageName = computed(() => pickerLanguages.find(option => option.value === pickerLanguage.value)?.label || '');
const pickerThemeName = computed(() => pickerThemes.find(option => option.value === pickerTheme.value)?.label || '');

// Save the profile form and close the dialog
const handleSaveProfile = () => {
	showMessageToast({ title: 'Profile updated', message: `Saved changes for ${profileName.value}.`, type: 'success' });
};

const dialogCode = `<Dialog>
    <DialogTrigger as-child><Button>Edit profile</Button></DialogTrigger>
    <DialogContent show-close-button>
        <DialogHeader>
            <DialogTitle>Edit profile</DialogTitle>
            <DialogDescription>Make changes to your profile.</DialogDescription>
        </DialogHeader>
        ...
    </DialogContent>
</Dialog>`;

const optionPickerCode = `<ListRow label="Language" :icon="GlobeIcon" :value="languageName" action @click="languageOpen = true" />

<OptionPickerDialog v-model:open="languageOpen" v-model="language" title="Language" :options="languages">
    <template #icon="{ option }"><LanguageFlag :code="option.value" size="lg" /></template>
</OptionPickerDialog>`;

const responsiveDialogCode = `<ResponsiveDialog v-model:open="open" title="Workspace settings" description="Phones get a sheet, larger screens a dialog.">
    <Input v-model="name" />
    <template #footer>
        <Button variant="primary">Save</Button>
    </template>
</ResponsiveDialog>`;

const sheetCode = `<Sheet>
    <SheetTrigger as-child><Button>Open</Button></SheetTrigger>
    <SheetContent side="right">...</SheetContent>
</Sheet>`;

const glossaryTermCode = `<p>
    A <GlossaryTerm term="Spring" definition="An easing that overshoots its target..." to="/blog/why-spring-animations-feel-faster">spring</GlossaryTerm> feels faster than it is.
    Every color is a <GlossaryTerm term="Design token" definition="A named value...">token</GlossaryTerm>.
</p>`;
</script>

<template>
	<div class="flex flex-col gap-12">
		<DemoPageHeader eyebrow="Components" title="Overlays" description="Modals spring in with a blur, sheets glide from any edge, and floating surfaces grow out of their trigger." :icon="Layers01Icon" />

		<!-- Dialog -->
		<DemoSection id="dialog" title="Dialog" badge="Updated" description="Dialogs rise and un-blur with a spring over a frosted backdrop. The close button spins on hover." :code="dialogCode" preview-class="flex flex-wrap items-center justify-center gap-4 py-12!">
			<!-- Edit profile -->
			<Dialog>
				<DialogTrigger as-child>
					<Button>
						<HugeiconsIcon :icon="UserIcon" />
						Edit profile
					</Button>
				</DialogTrigger>
				<DialogContent show-close-button class="sm:max-w-md">
					<DialogHeader>
						<DialogTitle>Edit profile</DialogTitle>
						<DialogDescription>Make changes to your public profile. Click save when you're done.</DialogDescription>
					</DialogHeader>
					<FieldGroup>
						<Field>
							<FieldLabel for="dialog-name">Name</FieldLabel>
							<Input id="dialog-name" v-model="profileName" />
						</Field>
						<Field>
							<FieldLabel for="dialog-handle">Username</FieldLabel>
							<Input id="dialog-handle" v-model="profileHandle" />
						</Field>
					</FieldGroup>
					<DialogFooter>
						<DialogClose as-child>
							<Button variant="secondary">Cancel</Button>
						</DialogClose>
						<DialogClose as-child>
							<Button @click="handleSaveProfile">Save changes</Button>
						</DialogClose>
					</DialogFooter>
				</DialogContent>
			</Dialog>

			<!-- Destructive alert dialog -->
			<AlertDialog>
				<AlertDialogTrigger as-child>
					<Button variant="red">
						<HugeiconsIcon :icon="Delete02Icon" />
						Delete project
					</Button>
				</AlertDialogTrigger>
				<AlertDialogContent>
					<div class="px-5 pt-5 pb-5 sm:px-6 sm:pt-6">
						<AlertDialogHeader>
							<AlertDialogTitle>Delete "acme-dashboard"?</AlertDialogTitle>
							<AlertDialogDescription>This permanently deletes the project, its deployments, and 14 environment variables. This action cannot be undone.</AlertDialogDescription>
						</AlertDialogHeader>
					</div>
					<AlertDialogFooter>
						<AlertDialogAction variant="red" @click="showMessageToast({ message: 'Project deleted.', type: 'error' })">Delete project</AlertDialogAction>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</DemoSection>

		<!-- Sheet -->
		<DemoSection id="sheet" title="Sheet" badge="Updated" description="Side panels glide in from any edge with a spring and leave quickly." :code="sheetCode" preview-class="flex flex-wrap items-center justify-center gap-3 py-12!">
			<Sheet v-for="side in sheetSides" :key="side">
				<SheetTrigger as-child>
					<Button variant="secondary">{{ side[0].toUpperCase() + side.slice(1) }}</Button>
				</SheetTrigger>
				<SheetContent :side="side">
					<SheetHeader>
						<SheetTitle>Workspace settings</SheetTitle>
						<SheetDescription>This sheet slid in from the {{ side }} edge.</SheetDescription>
					</SheetHeader>
					<div class="flex flex-col gap-4 px-4">
						<div class="flex items-center justify-between gap-4 rounded border border-border p-4">
							<div>
								<div class="text-sm font-semibold">Email notifications</div>
								<div class="text-xs text-muted-foreground">Receive a daily summary.</div>
							</div>
							<Switch v-model="emailNotifications" />
						</div>
					</div>
					<SheetFooter>
						<SheetClose as-child>
							<Button>Done</Button>
						</SheetClose>
					</SheetFooter>
				</SheetContent>
			</Sheet>
		</DemoSection>

		<!-- Responsive dialog -->
		<DemoSection id="responsive-dialog" title="Responsive dialog" badge="New" description="A sheet from the bottom on phones; on larger screens a centered dialog, or a panel on the right for long content. Resize the window to see it switch." :code="responsiveDialogCode" preview-class="flex flex-wrap items-center justify-center gap-3 py-12!">
			<Button variant="secondary" @click="responsiveDialogOpen = 'dialog'">Dialog on desktop</Button>
			<Button variant="secondary" @click="responsiveDialogOpen = 'panel'">Panel on desktop</Button>
			<ResponsiveDialog :open="!!responsiveDialogOpen" :desktop="responsiveDialogOpen || 'dialog'" title="Workspace settings" description="Phones get a sheet from the bottom, larger screens a dialog or a side panel." @update:open="value => { if (!value) responsiveDialogOpen = null; }">
				<FieldGroup>
					<Field>
						<FieldLabel for="responsive-dialog-name">Workspace name</FieldLabel>
						<Input id="responsive-dialog-name" v-model="profileName" />
					</Field>
				</FieldGroup>
				<template #footer>
					<Button variant="primary" @click="responsiveDialogOpen = null">Save</Button>
					<Button variant="secondary" @click="responsiveDialogOpen = null">Cancel</Button>
				</template>
			</ResponsiveDialog>
		</DemoSection>

		<!-- Option picker -->
		<DemoSection id="option-picker" title="Option picker" badge="New" description="Pick one option from a list, from the row that shows the current value: radio cards in a sheet on phones, in a dialog on larger screens. A tap picks and closes; the arrow keys change the pick and keep it open." :code="optionPickerCode">
			<ListGroup title="Preferences" class="mx-auto w-full max-w-md">
				<ListRow label="Language" :icon="GlobeIcon" :value="pickerLanguageName" action @click="openPicker = 'language'" />
				<ListRow label="Theme" :icon="PaintBoardIcon" :value="pickerThemeName" action @click="openPicker = 'theme'" />
			</ListGroup>
			<OptionPickerDialog :open="openPicker === 'language'" v-model="pickerLanguage" title="Language" :options="pickerLanguages" @update:open="open => { if (!open) openPicker = null; }">
				<template #icon="{ option }"><LanguageFlag :code="String(option.value)" size="lg" /></template>
			</OptionPickerDialog>
			<OptionPickerDialog :open="openPicker === 'theme'" v-model="pickerTheme" title="Theme" :options="pickerThemes" @update:open="open => { if (!open) openPicker = null; }" />
		</DemoSection>

		<!-- Popover and tooltip -->
		<DemoSection id="popover-tooltip" title="Popover & tooltip" badge="Updated" description="Floating surfaces scale and un-blur from their trigger's transform origin, on every side." preview-class="flex flex-wrap items-center justify-center gap-4 py-12!">
			<!-- Popover -->
			<Popover>
				<PopoverTrigger as-child>
					<Button variant="secondary">
						<HugeiconsIcon :icon="Settings02Icon" />
						Dimensions
					</Button>
				</PopoverTrigger>
				<PopoverContent class="w-80">
					<div class="flex flex-col gap-4">
						<div>
							<div class="text-sm font-semibold">Dimensions</div>
							<p class="mt-1 text-xs text-muted-foreground">Set the dimensions for the layer.</p>
						</div>
						<div class="grid grid-cols-[80px_1fr] items-center gap-3">
							<label class="text-xs font-semibold" for="pop-width">Width</label>
							<Input id="pop-width" model-value="100%" size="sm" />
							<label class="text-xs font-semibold" for="pop-height">Height</label>
							<Input id="pop-height" model-value="auto" size="sm" />
						</div>
					</div>
				</PopoverContent>
			</Popover>

			<!-- Tooltips on every side -->
			<Tooltip v-for="side in ['top', 'right', 'bottom', 'left'] as const" :key="side">
				<TooltipTrigger as-child>
					<Button variant="ghost">{{ side[0].toUpperCase() + side.slice(1) }}</Button>
				</TooltipTrigger>
				<TooltipContent :side="side">Tooltip on the {{ side }}</TooltipContent>
			</Tooltip>
		</DemoSection>

		<!-- Glossary term -->
		<DemoSection id="glossary-term" title="Glossary term" badge="New" description="Words of a text that open a card with their definition. With a page of their own they are a real link to it, so crawlers and readers without JavaScript reach it, and the card ends with a button to it." preview-class="flex justify-center py-12!" :code="glossaryTermCode">
			<p class="max-w-xl text-sm leading-loose text-muted-foreground">
				A <GlossaryTerm term="Spring" definition="An easing that overshoots its target a little and settles back, like a real object would." to="/blog/why-spring-animations-feel-faster">spring</GlossaryTerm> feels faster than it is, and it takes no more code than a plain ease. Every color here is a <GlossaryTerm term="Design token" definition="A named value (a color, a radius, a font) shared by every component, so one change reaches them all.">token</GlossaryTerm>, so the dark theme comes for free.
			</p>
		</DemoSection>

		<!-- Hover card -->
		<DemoSection id="hover-card" title="Hover card" badge="New" description="Rich previews on hover with open and close delays that feel intentional." preview-class="flex justify-center py-12!">
			<p class="text-sm text-muted-foreground">
				Built with love by
				<HoverCard>
					<HoverCardTrigger as-child>
						<a href="https://github.com/brumaombra" target="_blank" rel="noopener" class="font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4">@brumaombra</a>
					</HoverCardTrigger>
					<HoverCardContent class="w-80">
						<div class="flex gap-4">
							<Avatar size="lg">
								<AvatarImage src="/images/avatars/brumaombra.jpg" alt="brumaombra" />
								<AvatarFallback name="Mauro Brambilla" />
							</Avatar>
							<div class="flex flex-col gap-1.5">
								<div class="flex items-center gap-2">
									<span class="text-sm font-semibold">Mauro Brambilla</span>
									<Badge text="Author" color="yellow" />
								</div>
								<p class="text-xs leading-5 text-muted-foreground">Creator of UI Vintage, a Nuxt component library with a vintage soul.</p>
								<div class="flex items-center gap-1.5 text-[11px] text-muted-foreground">
									<HugeiconsIcon :icon="Calendar03Icon" class="size-3.5" />
									Joined March 2019
								</div>
							</div>
						</div>
					</HoverCardContent>
				</HoverCard>
			</p>
		</DemoSection>

		<!-- Command -->
		<DemoSection id="command" title="Command palette" badge="Updated" description="Inline or in a dialog. Filtering matches text and keywords, and a primary bar springs onto the highlighted row." preview-class="flex flex-col items-center gap-6">
			<Card padding="none" elevation="md" class="w-full max-w-md">
				<Command>
					<CommandInput placeholder="Type a command or search..." />
					<CommandList>
						<CommandGroup heading="Suggestions">
							<CommandItem value="calendar schedule">
								<HugeiconsIcon :icon="Calendar03Icon" />
								Calendar
							</CommandItem>
							<CommandItem value="search find">
								<HugeiconsIcon :icon="Search01Icon" />
								Search emoji
							</CommandItem>
							<CommandItem value="link copy url">
								<HugeiconsIcon :icon="Link01Icon" />
								Copy link
								<CommandShortcut>⌘L</CommandShortcut>
							</CommandItem>
						</CommandGroup>
						<CommandGroup heading="Settings">
							<CommandItem value="profile account">
								<HugeiconsIcon :icon="UserIcon" />
								Profile
								<CommandShortcut>⌘P</CommandShortcut>
							</CommandItem>
							<CommandItem value="settings preferences">
								<HugeiconsIcon :icon="Settings02Icon" />
								Settings
								<CommandShortcut>⌘,</CommandShortcut>
							</CommandItem>
						</CommandGroup>
					</CommandList>
				</Command>
			</Card>
			<Button variant="secondary" @click="paletteOpen = true">
				<HugeiconsIcon :icon="CommandIcon" />
				Open the global palette
				<KbdGroup :keys="['mod', 'k']" class="ml-1" />
			</Button>
		</DemoSection>
	</div>
</template>