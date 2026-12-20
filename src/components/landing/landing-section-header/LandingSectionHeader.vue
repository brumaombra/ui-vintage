<script setup lang="ts">
import { computed } from 'vue';
import type { HeadingLevel } from '../../../lib/common-types';
import { TitleHighlight } from '../../title-highlight';

// Props (the centered title and subtitle over a landing section, the last word of the title highlighted like a hero)
const props = withDefaults(defineProps<{
	title: string;
	subtitle: string;
	headingLevel?: HeadingLevel;
	/** How long after the title scrolls into view the underline draws itself in (e.g. '300ms'); without it the underline is simply there */
	drawDelay?: string;
}>(), {
	headingLevel: 2,
	drawDelay: ''
});

// Split the title so the last word can be highlighted like in the hero (the last two when the last one is very short, e.g. "love it")
const titleParts = computed(() => {
	const words = props.title.trim().split(' ');
	const highlightedCount = words.length > 2 && words[words.length - 1].length <= 3 ? 2 : 1;
	return { lead: words.slice(0, -highlightedCount).join(' '), highlight: words.slice(-highlightedCount).join(' ') };
});
</script>

<template>
	<div data-slot="landing-section-header" class="text-center mb-12">
		<!-- Title -->
		<component :is="`h${props.headingLevel}`" class="text-2xl md:!text-4xl font-bold text-foreground mb-4">
			{{ titleParts.lead }} <TitleHighlight :draw-delay="props.drawDelay">{{ titleParts.highlight }}</TitleHighlight>
		</component>

		<!-- Subtitle -->
		<p class="text-sm md:!text-base text-muted-foreground max-w-xl mx-auto">
			{{ props.subtitle }}
		</p>
	</div>
</template>