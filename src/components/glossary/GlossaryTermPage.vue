<script setup lang="ts">
import { useElementSize } from '@vueuse/core';
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import BookOpen01Icon from '@hugeicons/core-free-icons/BookOpen01Icon';
import Idea01Icon from '@hugeicons/core-free-icons/Idea01Icon';
import LinkSquare02Icon from '@hugeicons/core-free-icons/LinkSquare02Icon';
import News01Icon from '@hugeicons/core-free-icons/News01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import type { HugeiconsIconDefinition } from '../../lib/common-types';
import BlogContentRenderer from '../blog/BlogContentRenderer.vue';
import { SectionTitle } from '../section-title';
import { Card } from '../ui/card';
import GlossaryBreadcrumbs from './GlossaryBreadcrumbs.vue';
import GlossaryFactSection from './GlossaryFactSection.vue';
import GlossaryPostsList from './GlossaryPostsList.vue';

// Props (entry is the Nuxt Content entry of the glossary collection: term, definition, example, sources and body)
const props = withDefaults(defineProps<{
	entry: Record<string, any>;
	relatedTerms?: Array<{
		path: string;
		term: string;
	}>;
	posts?: Array<{
		path: string;
		title: string;
		description?: string;
		image?: string;
		categoryText?: string;
	}>;
	exampleTitle?: string; // Title of the example ("Example" by default)
	exampleIcon?: HugeiconsIconDefinition;
}>(), {
	relatedTerms: () => [],
	posts: () => [],
	exampleTitle: '',
	exampleIcon: () => Idea01Icon
});

// Slots (media: under the title, such as a video; facts-start and facts: sections of the app in the facts card, as GlossaryFactSection, before and after the related terms)
const slots = defineSlots<{
	'media'?: () => unknown;
	'facts-start'?: () => unknown;
	'facts'?: () => unknown;
}>();

const { t } = useI18n();

// Where the definition comes from
const sources = computed(() => (props.entry.sources || []) as Array<{ title: string; url: string }>);

// Whether the facts card has something to show
const hasFacts = computed(() => Boolean(props.relatedTerms.length || sources.value.length || slots['facts-start'] || slots.facts));

// Height of the facts card: one taller than the screen scrolls up to its end before it sticks (its last sections stayed out of sight until the end of the page)
const factsRef = ref<HTMLElement | null>(null);
const { height: factsHeight } = useElementSize(factsRef, undefined, { box: 'border-box' });
</script>

<template>
	<div>
		<!-- Breadcrumbs -->
		<GlossaryBreadcrumbs :term="props.entry.term" />

		<!-- The term and its posts on the left, a sticky card with the facts on the right (on phones the facts come before the posts, which can be many) -->
		<div class="grid grid-cols-1 gap-x-10 gap-y-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-y-0">
			<article class="min-w-0">
				<!-- Header (on phones the title has the size of the ones of the posts, and a word that still doesn't fit wraps: "Entwicklungsboard" was cut at the edge of the screen) -->
				<p class="text-xs font-bold uppercase tracking-[0.2em] text-foreground dark:text-primary">{{ t('uiVintage.glossary.title') }}</p>
				<h1 class="mt-2 text-3xl font-bold leading-[1.1] text-foreground wrap-break-word sm:text-4xl md:text-5xl">{{ props.entry.term }}</h1>

				<!-- App content under the title (e.g. a video) -->
				<div v-if="$slots.media" class="mt-6">
					<slot name="media" />
				</div>

				<!-- Definition (same card as the "In short" box of the blog posts) -->
				<Card role="region" padding="none" class="mt-6" :aria-label="t('uiVintage.glossary.definition')">
					<!-- Header: icon tile and label -->
					<div class="flex items-center gap-3 px-5 py-3.5">
						<span class="flex size-7 shrink-0 items-center justify-center rounded border border-primary/30">
							<HugeiconsIcon :icon="BookOpen01Icon" class="size-3.5 text-primary" />
						</span>
						<p class="text-sm font-semibold text-foreground">{{ t('uiVintage.glossary.definition') }}</p>
					</div>

					<!-- The definition (same size and line height as the explanation below) -->
					<p class="border-t border-border px-5 py-4 text-[14px] leading-[1.8] text-foreground sm:text-[15px] sm:leading-[1.85]">{{ props.entry.definition }}</p>
				</Card>

				<!-- Explanation -->
				<BlogContentRenderer :value="props.entry" class="mt-6" />

				<!-- Example -->
				<Card v-if="props.entry.example" padding="all" class="mt-8">
					<h2 class="flex items-center gap-2 text-sm font-bold text-foreground">
						<span class="flex size-8 items-center justify-center rounded border border-primary/25 bg-primary/10 text-primary">
							<HugeiconsIcon :icon="props.exampleIcon" class="size-4" />
						</span>
						{{ props.exampleTitle || t('uiVintage.glossary.example') }}
					</h2>
					<p class="mt-3 text-sm leading-relaxed text-foreground md:text-[15px]">{{ props.entry.example }}</p>
				</Card>
			</article>

			<!-- Facts of the term -->
			<aside v-if="hasFacts" ref="factsRef" :style="{ '--facts-height': `${factsHeight}px` }" class="min-w-0 lg:sticky lg:top-[min(6rem,calc(100vh-var(--facts-height)-1.5rem))] lg:row-span-2 lg:self-start">
				<Card padding="none" class="divide-y divide-dashed divide-border">
					<!-- Sections of the app before the related terms -->
					<slot name="facts-start" />

					<!-- Related terms -->
					<GlossaryFactSection v-if="props.relatedTerms.length" :title="t('uiVintage.glossary.relatedTerms')" :links="props.relatedTerms.map(relatedTerm => ({ to: relatedTerm.path, label: relatedTerm.term }))" />

					<!-- Sections of the app after the related terms -->
					<slot name="facts" />

					<!-- Sources -->
					<GlossaryFactSection v-if="sources.length" :title="t('uiVintage.glossary.sources')">
						<ul class="mt-2 space-y-2 text-xs">
							<li v-for="source in sources" :key="source.url">
								<a :href="source.url" target="_blank" rel="noopener" class="inline-flex items-start gap-1 font-semibold text-foreground hover:text-primary">
									<HugeiconsIcon :icon="LinkSquare02Icon" class="mt-0.5 size-3.5 shrink-0 text-primary" />
									{{ source.title }}
								</a>
							</li>
						</ul>
					</GlossaryFactSection>
				</Card>
			</aside>

			<!-- Posts that use the term -->
			<section v-if="props.posts.length" class="mt-4 min-w-0 lg:col-start-1 lg:row-start-2 lg:mt-12">
				<SectionTitle :title="t('uiVintage.glossary.posts')" :icon="News01Icon" />
				<GlossaryPostsList :posts="props.posts" />
			</section>
		</div>
	</div>
</template>