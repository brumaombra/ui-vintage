<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { computed } from 'vue';
import type { HeadingLevel } from '../../lib/common-types';
import { cn } from '../../lib/utils';
import { TitleHighlight } from '../title-highlight';

// Props (a page title whose words appear one after the other, the last ones highlighted with a hand-drawn underline)
const props = withDefaults(defineProps<{
	title: string;
	/** Number of words highlighted at the end of the title */
	highlightCount?: number;
	headingLevel?: HeadingLevel;
	class?: HTMLAttributes['class'];
}>(), {
	highlightCount: 1,
	headingLevel: 1
});

// Split the title so every word can be revealed one after the other, the last ones as a single highlighted block
const titleParts = computed(() => {
	const words = props.title.trim().split(' ');
	return { leadWords: words.slice(0, -props.highlightCount), highlight: words.slice(-props.highlightCount).join(' ') };
});

// Delay of the underline (after the last word appears)
const underlineDelay = computed(() => `${(titleParts.value.leadWords.length + props.highlightCount) * 70 + 250}ms`);
</script>

<template>
	<component :is="`h${props.headingLevel}`" data-slot="reveal-title" :class="cn('reveal-title text-4xl font-bold leading-[1.1] text-foreground md:text-6xl', props.class)">
		<template v-for="(word, index) in titleParts.leadWords" :key="index">
			<span class="reveal-title__word inline-block" :style="{ '--delay': `${index * 70 + 120}ms` }">{{ word }}</span>{{ ' ' }}
		</template>

		<!-- Highlighted words, with the hand-drawn underline drawing itself after they appear -->
		<TitleHighlight class="reveal-title__word" :style="{ '--delay': `${titleParts.leadWords.length * 70 + 120}ms` }" :draw-delay="underlineDelay">{{ titleParts.highlight }}</TitleHighlight>
	</component>
</template>

<style scoped>
/* Words appear one after the other with the library fade-up (opacity, lift and blur) */
.reveal-title__word {
	animation: var(--animate-uv-fade-up);
	animation-duration: 700ms;
	animation-delay: var(--delay, 0ms);
}

@media (prefers-reduced-motion: reduce) {
	.reveal-title__word {
		animation: none;
	}
}
</style>