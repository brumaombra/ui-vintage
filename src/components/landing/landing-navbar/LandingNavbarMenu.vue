<script setup lang="ts">
import { NuxtLinkLocale } from '#components';
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import Cancel01Icon from '@hugeicons/core-free-icons/Cancel01Icon';
import Menu01Icon from '@hugeicons/core-free-icons/Menu01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { Button } from '../../ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '../../ui/sheet';
import LogoImage from '../../logo-image/LogoImage.vue';
import { cn } from '../../../lib/utils';
import type { LandingNavbarLink } from './types';

// Props
const props = withDefaults(defineProps<{
	links: LandingNavbarLink[];
	appName?: string;
	lightLogo?: string;
	darkLogo?: string;
}>(), {
	appName: '',
	lightLogo: '',
	darkLogo: ''
});

const { t } = useI18n();

// Show the dark logo only when it differs from the light one
const hasDarkLogo = computed(() => !!props.darkLogo && props.darkLogo !== props.lightLogo);
</script>

<template>
	<!-- Side menu with every link, opened by a menu button (a compact list, so it fits a phone screen without scrolling) -->
	<Sheet>
		<SheetTrigger as-child>
			<Button variant="secondary" size="icon" :aria-label="t('uiVintage.landingNavbar.openMenu')">
				<HugeiconsIcon :icon="Menu01Icon" class="size-5" />
			</Button>
		</SheetTrigger>

		<SheetContent side="left" class="w-72 gap-0 overflow-y-auto sm:max-w-72">
			<!-- Logo and app name as the title, and the close button -->
			<SheetHeader class="flex-row items-center justify-between gap-3 border-b border-border py-2 pr-2 pl-4">
				<SheetTitle class="flex min-w-0 items-center gap-2 text-sm">
					<template v-if="props.lightLogo">
						<LogoImage :src="props.lightLogo" alt="" :size="24" :class="cn('size-6 shrink-0 object-contain', hasDarkLogo && 'dark:hidden')" />
						<LogoImage v-if="hasDarkLogo" :src="props.darkLogo" alt="" :size="24" class="hidden size-6 shrink-0 object-contain dark:block" />
					</template>
					<span class="truncate">{{ props.appName || t('uiVintage.landingNavbar.menu') }}</span>
				</SheetTitle>
				<SheetDescription class="sr-only">{{ t('uiVintage.landingNavbar.menuDescription') }}</SheetDescription>
				<SheetClose as-child>
					<Button variant="ghost" size="icon-sm" :aria-label="t('uiVintage.buttons.close')">
						<HugeiconsIcon :icon="Cancel01Icon" class="size-4" />
					</Button>
				</SheetClose>
			</SheetHeader>

			<!-- One row per link: icon tile, label and a description of up to two lines, in a square container like the items of the dashboard sidebar (the current page marked with a tinted box and a primary bar) -->
			<nav class="p-2">
				<ul class="space-y-0.5">
					<li v-for="link in props.links" :key="link.id">
						<SheetClose as-child>
							<NuxtLinkLocale :to="link.to" :target="link.newTab ? '_blank' : undefined" :aria-current="link.active ? 'page' : undefined" :data-active="link.active ? 'true' : undefined" :class="cn('relative flex items-center gap-3 overflow-hidden rounded px-2.5 py-2 transition-colors duration-150 hover:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45 data-[active=true]:bg-primary/10', 'before:absolute before:inset-y-2 before:left-0 before:w-0.5 before:origin-center before:scale-y-0 before:bg-primary before:transition-transform before:duration-300 before:ease-spring data-[active=true]:before:scale-y-100')">
								<span v-if="link.icon" class="flex size-8 shrink-0 items-center justify-center rounded border border-primary/25 bg-primary/10 text-primary">
									<HugeiconsIcon :icon="link.icon" class="size-4" />
								</span>
								<span class="min-w-0">
									<span class="block text-[13px] font-bold leading-tight text-foreground">{{ link.label }}</span>
									<span v-if="link.description" class="mt-0.5 line-clamp-2 block text-[11px] leading-snug text-muted-foreground">{{ link.description }}</span>
								</span>
							</NuxtLinkLocale>
						</SheetClose>
					</li>
				</ul>
			</nav>
		</SheetContent>
	</Sheet>
</template>
