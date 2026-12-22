<script setup lang="ts">
import { NuxtImg, NuxtLinkLocale } from '#components';
import { nextTick, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { useHistoryEntryValue } from '../../lib/history-entry';
import { LoadMoreButton } from '../load-more-button';
import { Card } from '../ui/card';

// Posts shown before the button that shows them all (a common term can be in dozens of posts)
const INITIAL_POSTS = 6;

// Props
const props = defineProps<{
	posts: Array<{
		path: string;
		title: string;
		image?: string;
		categoryText?: string;
	}>;
}>();

const { t } = useI18n();
const isExpanded = ref(false);
const listRef = ref<HTMLElement | null>(null);

// Keep the list open for the reader who comes back from a post
const saveExpanded = useHistoryEntryValue({ key: 'uvGlossaryPostsExpanded', value: isExpanded });

// Show every post, and move the focus to the first new one (the button that had it goes away)
const showAllPosts = async () => {
	isExpanded.value = true;
	await nextTick();
	listRef.value?.querySelectorAll('a')[INITIAL_POSTS]?.focus();
};
</script>

<template>
	<div>
		<!-- Posts as compact rows (the ones after the first few are only hidden, so crawlers find every link) -->
		<Card padding="none" class="overflow-hidden">
			<ul ref="listRef" class="divide-y divide-border" @click.capture="saveExpanded">
				<li v-for="(post, index) in props.posts" v-show="isExpanded || index < INITIAL_POSTS" :key="post.path">
					<NuxtLinkLocale :to="post.path" class="group/post flex items-center gap-3 p-3 transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-inset focus-visible:ring-ring/45 md:gap-4 md:px-4">
						<!-- Featured image (decorative: the link already says the title) -->
						<div v-if="post.image" class="aspect-video w-24 shrink-0 overflow-hidden rounded border border-border bg-surface md:w-32">
							<NuxtImg :src="post.image" alt="" height="72" width="128" format="avif" quality="65" :sizes="{ 480: '96px', 1280: '128px' }" loading="lazy" decoding="async" class="size-full object-cover" />
						</div>

						<!-- Category and title -->
						<div class="flex min-w-0 flex-1 flex-col gap-1">
							<span v-if="post.categoryText" class="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground md:text-[11px]">
								<span aria-hidden="true" class="size-1.5 shrink-0 rounded-full bg-primary" />
								{{ post.categoryText }}
							</span>
							<h3 class="line-clamp-2 text-[13px] font-semibold leading-snug text-foreground md:text-sm">{{ post.title }}</h3>
						</div>

						<!-- Chevron -->
						<HugeiconsIcon :icon="ArrowRight01Icon" aria-hidden="true" class="size-4 shrink-0 text-muted-foreground transition-[translate] duration-300 ease-spring group-hover/post:translate-x-1" />
					</NuxtLinkLocale>
				</li>
			</ul>
		</Card>

		<!-- Button to show the rest -->
		<LoadMoreButton v-if="!isExpanded && props.posts.length > INITIAL_POSTS" :text="t('uiVintage.glossary.showAllPosts', { count: props.posts.length })" @load-more="showAllPosts" />
	</div>
</template>