<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import Cancel01Icon from '@hugeicons/core-free-icons/Cancel01Icon';
import Search01Icon from '@hugeicons/core-free-icons/Search01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { useHistoryEntryValue } from '../../lib/history-entry';
import BlogViewAllLink from '../blog/BlogViewAllLink.vue';
import { EmptyStateCard } from '../empty-state-card';
import { RevealTitle } from '../reveal-title';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { buildGlossaryLetters, filterGlossaryTerms, groupTermsByLetter } from './glossaryPageUtils';
import type { GlossaryTermData } from './glossaryPageUtils';
import GlossaryBreadcrumbs from './GlossaryBreadcrumbs.vue';

// Props
const props = withDefaults(defineProps<{
	title: string;
	/** Number of words highlighted at the end of the title */
	highlightCount?: number;
	intro?: string;
	terms?: GlossaryTermData[];
	searchPlaceholder?: string; // Hint in the search field, with a term or two of the app
}>(), {
	highlightCount: 1,
	intro: '',
	terms: () => [],
	searchPlaceholder: ''
});

const { t, locale } = useI18n();

// Text typed in the search, and the field around the search input (to give it the focus back)
const searchQuery = ref('');
const searchField = ref<HTMLElement | null>(null);

// Keep the search for the reader who comes back from a term
const saveSearch = useHistoryEntryValue({ key: 'uvGlossarySearch', value: searchQuery });

// Terms that match the search, grouped by letter
const matchingTerms = computed(() => filterGlossaryTerms({ terms: props.terms, query: searchQuery.value }));
const groups = computed(() => groupTermsByLetter({ terms: matchingTerms.value, locale: locale.value }));

// Letters of the navigation (the same during a search), and the ones that have at least one matching term
const letters = computed(() => buildGlossaryLetters(props.terms));
const activeLetters = computed(() => new Set(groups.value.map(group => group.letter)));

// Clear the search and put the focus back in the search input (the clear button disappears with the search)
const clearSearch = () => {
	searchQuery.value = '';
	searchField.value?.querySelector('input')?.focus();
};
</script>

<template>
	<div>
		<!-- Breadcrumbs -->
		<GlossaryBreadcrumbs />

		<!-- Header -->
		<div class="mb-12 max-w-3xl md:mb-16">
			<p class="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-foreground dark:text-primary">{{ t('uiVintage.glossary.title') }}</p>
			<RevealTitle :title="props.title" :highlight-count="props.highlightCount" />
			<p v-if="props.intro" class="mt-6 text-sm leading-relaxed text-muted-foreground md:text-lg">{{ props.intro }}</p>
		</div>

		<!-- Search and letters: a card with the search field and a tile per letter (the letters without terms are dimmed, and left out for screen readers: there is nothing to reach) -->
		<div class="mb-10">
			<Card padding="all">
				<div ref="searchField">
					<Input v-model="searchQuery" type="search" :aria-label="t('uiVintage.glossary.search')" :placeholder="props.searchPlaceholder || t('uiVintage.glossary.search')">
						<template #prefix>
							<HugeiconsIcon :icon="Search01Icon" class="size-4 text-muted-foreground" />
						</template>
					</Input>
				</div>
				<nav :aria-label="t('uiVintage.glossary.letters')" :class="['mt-4 grid grid-cols-9 gap-1.5', letters.length > 26 ? 'sm:grid-cols-14' : 'sm:grid-cols-13']">
					<component :is="activeLetters.has(letter) ? 'a' : 'span'"
						v-for="letter in letters"
						:key="letter"
						:href="activeLetters.has(letter) ? `#letter-${letter}` : undefined"
						:aria-hidden="activeLetters.has(letter) ? undefined : 'true'"
						:class="['flex h-9 items-center justify-center rounded border text-sm font-bold transition-colors', activeLetters.has(letter) ? 'border-border bg-secondary text-foreground hover:border-primary hover:bg-primary hover:text-primary-foreground' : 'border-transparent text-muted-foreground/40']">
						{{ letter }}
					</component>
				</nav>
			</Card>

			<!-- Number of matches while searching (a live region that is always on the page, so screen readers read each new count), and the button that clears the search -->
			<div :class="['flex items-center gap-2 text-xs text-muted-foreground', { 'mt-4': searchQuery }]">
				<p role="status" aria-live="polite">{{ searchQuery ? t('uiVintage.glossary.results', matchingTerms.length) : '' }}</p>
				<Button v-if="searchQuery" variant="link" size="sm" @click="clearSearch">
					<HugeiconsIcon :icon="Cancel01Icon" aria-hidden="true" />
					{{ t('uiVintage.glossary.clearSearch') }}
				</Button>
			</div>
		</div>

		<!-- No term matches the search -->
		<EmptyStateCard v-if="!groups.length" :icon="Search01Icon" :heading-level="2" :title="searchQuery ? t('uiVintage.glossary.noResults', { query: searchQuery }) : t('uiVintage.common.empty.title')" />

		<!-- The terms: a grid of cards under each letter -->
		<div v-else class="space-y-12" @click.capture="saveSearch">
			<section v-for="group in groups" :id="`letter-${group.letter}`" :key="group.letter" class="scroll-mt-24">
				<h2 class="mb-4 flex items-center gap-3 text-lg font-bold text-foreground">
					<span class="flex h-9 min-w-9 items-center justify-center rounded bg-primary px-1.5 text-primary-foreground">{{ group.letter }}</span>
					<span class="h-px flex-1 bg-border" aria-hidden="true" />
				</h2>
				<div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
					<NuxtLinkLocale v-for="term in group.terms" :key="term.path" :to="term.path" class="group block h-full rounded focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45">
						<Card interactive padding="all" class="h-full">
							<span class="text-base font-bold text-foreground">{{ term.term }}</span>
							<span class="mt-2 text-sm leading-relaxed text-muted-foreground">{{ term.definition }}</span>
							<BlogViewAllLink :label="t('uiVintage.glossary.readDefinition')" class="mt-auto pt-4" />
						</Card>
					</NuxtLinkLocale>
				</div>
			</section>
		</div>
	</div>
</template>