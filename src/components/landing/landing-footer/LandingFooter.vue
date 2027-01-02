<script setup lang="ts">
import LogoImage from '../../logo-image/LogoImage.vue';
import FavouriteIcon from '@hugeicons/core-free-icons/FavouriteIcon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { useState } from 'nuxt/app';
import { computed, onMounted, type HTMLAttributes } from 'vue';
import { useI18n } from 'vue-i18n';
import { cn } from '../../../lib/utils';
import type { HeadingLevel, HugeiconsIconDefinition } from '../../../lib/common-types';

// Footer link (the path is localized by the link, external URLs work too)
export interface LandingFooterLink {
	id: string;
	label: string;
	to: string;
	newTab?: boolean;
}

export interface LandingFooterSection {
	id: string;
	title: string;
	links: LandingFooterLink[];
}

// Social profile, shown as a squared icon link under the description (the label is its accessible name and tooltip)
export interface LandingFooterSocialLink {
	id: string;
	label: string;
	href: string;
	icon: HugeiconsIconDefinition;
}

// Props
const props = withDefaults(defineProps<{
	appName: string;
	appLogo?: string;
	appLogoDark?: string;
	appLinkTo?: string;
	logoClass?: HTMLAttributes['class'];
	appDescription?: string;
	sections?: LandingFooterSection[];
	socialLinks?: LandingFooterSocialLink[];
	authorName?: string;
	authorLink?: string;
	/** @default new Date().getFullYear() */
	year?: number;
	showBottomBar?: boolean;
	/** @default 2 */
	headingLevel?: HeadingLevel;
	/** @deprecated Use headingLevel, the same name in every component */
	level?: HeadingLevel;
	class?: HTMLAttributes['class'];
	containerClass?: HTMLAttributes['class'];
	brandClass?: HTMLAttributes['class'];
	sectionsClass?: HTMLAttributes['class'];
	bottomBarClass?: HTMLAttributes['class'];
}>(), {
	appLinkTo: '/',
	appDescription: '',
	sections: () => [],
	socialLinks: () => [],
	authorName: '',
	authorLink: '',
	showBottomBar: true
});

// The heading tag: headingLevel, or the deprecated level, h2 by default
const headingTag = computed(() => `h${props.headingLevel ?? props.level ?? 2}`);

const { t } = useI18n();
const logoAlt = computed(() => props.appName ? t('uiVintage.common.logo', { name: props.appName }) : t('uiVintage.common.home'));
const hasSingleSection = computed(() => props.sections.length === 1);

// Year rendered on the server (kept in the payload so hydration matches), then the visitor's year once mounted (prerendered pages keep the build year)
const currentYear = useState('uiVintageFooterYear', () => new Date().getFullYear());

// Get the link props (new tab links open in a separate, unlinked tab)
const getLinkProps = (link: LandingFooterLink) => {
	return {
		to: link.to,
		...(link.newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})
	};
};

// Logo sources for each theme (either one falls back to the other)
const lightLogo = computed(() => props.appLogo || props.appLogoDark || '');
const darkLogo = computed(() => props.appLogoDark || props.appLogo || '');
const hasDarkLogo = computed(() => darkLogo.value !== lightLogo.value);

// Show the current year once mounted
onMounted(() => {
	currentYear.value = new Date().getFullYear();
});
</script>

<template>
	<footer :class="cn('relative z-10 border-t border-border bg-card', props.class)">
		<!-- Same width and padding as the landing content, so the footer lines up with the page -->
		<div :class="cn('mx-auto max-w-6xl px-3 py-12 sm:px-6 lg:px-8', props.containerClass)">
			<div :class="cn('flex flex-col gap-8 md:flex-row md:items-start md:justify-between')">
				<!-- Brand section -->
				<div :class="cn('max-w-md flex-1', props.brandClass)">
					<!-- App logo and name (home link, the path is localized) -->
					<NuxtLinkLocale :to="props.appLinkTo" class="mb-4 inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground transition-opacity duration-150 hover:opacity-80">
						<template v-if="lightLogo">
							<LogoImage :src="lightLogo" :alt="logoAlt" :size="32" :sizes="{ 320: '32px', 1280: '32px' }" loading="lazy" :class="cn('size-8 shrink-0 object-contain', hasDarkLogo && 'dark:hidden', props.logoClass)" />
							<LogoImage v-if="hasDarkLogo" :src="darkLogo" :alt="logoAlt" :size="32" :sizes="{ 320: '32px', 1280: '32px' }" loading="lazy" :class="cn('hidden size-8 shrink-0 object-contain dark:block', props.logoClass)" />
						</template>
						<span>{{ props.appName }}</span>
					</NuxtLinkLocale>

					<!-- App description -->
					<p v-if="props.appDescription" class="max-w-sm text-xs md:text-sm leading-relaxed text-muted-foreground">
						{{ props.appDescription }}
					</p>

					<!-- Social profiles (squared icon links, opened in a separate, unlinked tab) -->
					<ul v-if="props.socialLinks.length" class="mt-5 flex flex-wrap items-center gap-2">
						<li v-for="link in props.socialLinks" :key="link.id">
							<a :href="link.href" target="_blank" rel="noopener noreferrer" :aria-label="link.label" :title="link.label" class="flex size-9 items-center justify-center rounded border border-primary/25 bg-primary/10 text-primary transition-colors duration-150 hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45">
								<HugeiconsIcon :icon="link.icon" class="size-5" aria-hidden="true" />
							</a>
						</li>
					</ul>
				</div>

				<!-- Single link section -->
				<div v-if="hasSingleSection" :class="cn('min-w-0 md:flex md:justify-end', props.sectionsClass)">
					<div class="md:text-right">
						<!-- Section title -->
						<component :is="headingTag" class="mb-4 font-semibold text-foreground">
							{{ props.sections[0]?.title }}
						</component>

						<!-- Section links -->
						<ul class="space-y-3 text-xs sm:text-sm">
							<li v-for="link in props.sections[0]?.links" :key="link.id">
								<NuxtLinkLocale v-bind="getLinkProps(link)" class="bg-[linear-gradient(var(--primary),var(--primary))] bg-[length:0%_2px] bg-left-bottom bg-no-repeat text-muted-foreground transition-[color,background-size] duration-300 ease-out-expo hover:bg-[length:100%_2px] hover:text-foreground">
									{{ link.label }}
								</NuxtLinkLocale>
							</li>
						</ul>
					</div>
				</div>

				<!-- Link sections -->
				<div v-else class="flex flex-col gap-8 md:max-w-[60%] md:flex-row md:flex-wrap md:justify-end md:gap-16">
					<div v-for="section in props.sections" :key="section.id" :class="cn('min-w-28', props.sectionsClass)">
						<!-- Section title -->
						<component :is="headingTag" class="mb-4 font-semibold text-foreground">
							{{ section.title }}
						</component>

						<!-- Section links -->
						<ul class="space-y-3 text-xs sm:text-sm">
							<li v-for="link in section.links" :key="link.id">
								<NuxtLinkLocale v-bind="getLinkProps(link)" class="bg-[linear-gradient(var(--primary),var(--primary))] bg-[length:0%_2px] bg-left-bottom bg-no-repeat text-muted-foreground transition-[color,background-size] duration-300 ease-out-expo hover:bg-[length:100%_2px] hover:text-foreground">
									{{ link.label }}
								</NuxtLinkLocale>
							</li>
						</ul>
					</div>
				</div>
			</div>

			<!-- Bottom bar -->
			<div v-if="props.showBottomBar" :class="cn('mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-xs md:text-sm text-muted-foreground md:flex-row', props.bottomBarClass)">
				<!-- Copyright -->
				<div>
					&copy; {{ props.year ?? currentYear }} {{ props.appName }}. {{ t('uiVintage.footer.allRightsReserved') }}
				</div>

				<!-- Author -->
				<div v-if="props.authorName && props.authorLink" class="flex flex-wrap items-center justify-center gap-1.5 md:justify-end">
					<span>{{ t('uiVintage.footer.madeWith') }}</span>
					<HugeiconsIcon :icon="FavouriteIcon" class="size-4 shrink-0 text-destructive" />
					<span>{{ t('uiVintage.footer.by') }}</span>
					<a :href="props.authorLink" target="_blank" rel="noopener noreferrer" class="font-semibold text-foreground hover:underline">
						{{ props.authorName }}
					</a>
				</div>
			</div>

			<!-- App content under the bottom bar (e.g. a disclaimer) -->
			<div v-if="$slots.bottom" class="mt-6">
				<slot name="bottom" />
			</div>
		</div>
	</footer>
</template>