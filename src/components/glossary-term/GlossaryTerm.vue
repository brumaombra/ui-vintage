<script setup lang="ts">
import { NuxtLinkLocale } from '#components';
import type { HTMLAttributes } from 'vue';
import { useI18n } from 'vue-i18n';
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import BookOpen01Icon from '@hugeicons/core-free-icons/BookOpen01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';

// Props
const props = defineProps<{
	term: string; // Name of the term, the title of the card (and the words in the text when the slot is empty)
	definition: string; // Short definition shown in the card
	to?: string; // Page of the term: the words become a real link to it, and the card gets a "Read more" button
	class?: HTMLAttributes['class'];
}>();

const { t } = useI18n();

// Look of the words in the text
const wordsClasses = 'not-prose cursor-pointer rounded-sm font-semibold text-foreground underline decoration-primary decoration-[1.5px] underline-offset-4 transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45';

// Open the card instead of the page of the term on a plain click; with a modifier key the browser opens the page (for example in a new tab), and the click never reaches the trigger, which would open the card too
const handleLinkClick = (event: MouseEvent) => {
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
		event.stopImmediatePropagation();
	} else {
		event.preventDefault();
	}
};
</script>

<template>
	<Popover>
		<!-- In both kinds of words, a word joiner (&#8288;) keeps the icon on the line of the last word (it used to wrap alone onto the next one) -->
		<!-- Words with a page: a real link, so crawlers and readers without JavaScript reach it (it drops the button type the trigger adds) -->
		<NuxtLinkLocale v-if="props.to" v-slot="{ href }" :to="props.to" custom>
			<PopoverTrigger as-child>
				<a :href="href" :type="undefined" :class="cn(wordsClasses, props.class)" @click.capture="handleLinkClick">
					<slot>{{ props.term }}</slot><span aria-hidden="true" class="whitespace-nowrap">&#8288;<HugeiconsIcon :icon="BookOpen01Icon" class="ml-0.5 inline size-3.5 -translate-y-1.5 align-baseline text-primary" /></span>
				</a>
			</PopoverTrigger>
		</NuxtLinkLocale>

		<!-- Words without a page: a button that only opens the card -->
		<PopoverTrigger v-else :class="cn(wordsClasses, props.class)">
			<slot>{{ props.term }}</slot><span aria-hidden="true" class="whitespace-nowrap">&#8288;<HugeiconsIcon :icon="BookOpen01Icon" class="ml-0.5 inline size-3.5 -translate-y-1.5 align-baseline text-primary" /></span>
		</PopoverTrigger>

		<!-- Card: the term next to its icon, the definition under them at full width, and the way to the page (smaller text and padding on phones, where it covers the text) -->
		<PopoverContent data-slot="glossary-term-content" :aria-label="props.term" :collision-padding="16" class="w-[min(20rem,calc(100vw-2rem))] p-3 md:p-4">
			<div class="flex items-center gap-2.5 md:gap-3">
				<span class="flex size-7 shrink-0 items-center justify-center rounded border border-primary/25 bg-primary/10 text-primary md:size-9">
					<HugeiconsIcon :icon="BookOpen01Icon" aria-hidden="true" class="size-3.5 md:size-4.5" />
				</span>
				<p class="text-sm font-bold text-foreground md:text-base">{{ props.term }}</p>
			</div>
			<p class="mt-2 text-xs leading-relaxed text-muted-foreground md:mt-3 md:text-sm">{{ props.definition }}</p>
			<Button v-if="props.to" :to="props.to" variant="secondary" size="sm" class="mt-3 w-full md:mt-4">
				{{ t('uiVintage.blog.readMore') }}
				<HugeiconsIcon :icon="ArrowRight01Icon" aria-hidden="true" />
			</Button>
		</PopoverContent>
	</Popover>
</template>