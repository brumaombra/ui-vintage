<script setup lang="ts">
import Cancel01Icon from '@hugeicons/core-free-icons/Cancel01Icon';
import Tick02Icon from '@hugeicons/core-free-icons/Tick02Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { useBlogListVariant } from './blog-list-context';

// Marker of the surrounding BlogList
const variant = useBlogListVariant();

// Marker classes (the numbers come from a CSS counter, with a leading zero)
const getMarkerClasses = () => {
	const toneClasses = {
		checkmark: 'rounded bg-success/10 text-success',
		cross: 'rounded bg-destructive/10 text-destructive',
		numbered: 'rounded border border-primary text-[11px] font-semibold tabular-nums text-foreground before:content-[counter(uv-blog-list,decimal-leading-zero)]',
		circle: ''
	};
	return ['mt-px flex size-5 shrink-0 items-center justify-center', toneClasses[variant.value]];
};
</script>

<template>
	<li data-aos="blur-up" class="uv-blog-list-item flex items-start gap-3 px-4 py-3.5 text-xs leading-relaxed text-foreground [counter-increment:uv-blog-list] sm:px-5 md:text-sm">
		<!-- Marker -->
		<span aria-hidden="true" :class="getMarkerClasses()">
			<HugeiconsIcon v-if="variant === 'checkmark'" :icon="Tick02Icon" :stroke-width="2.5" class="size-3" />
			<HugeiconsIcon v-else-if="variant === 'cross'" :icon="Cancel01Icon" :stroke-width="2.5" class="size-3" />
			<span v-else-if="variant === 'circle'" class="size-1.5 rounded-full bg-primary" />
		</span>

		<!-- Content -->
		<div class="min-w-0 flex-1">
			<slot />
		</div>
	</li>
</template>

<style scoped>
/* Rich content of an item (a Markdown list): paragraphs without gaps, bold text and links like the article text */
.uv-blog-list-item :deep(p) {
	margin: 0;
}

.uv-blog-list-item :deep(p + p) {
	margin-top: 0.5rem;
}

.uv-blog-list-item :deep(strong) {
	font-weight: 700;
	color: var(--foreground);
}

.uv-blog-list-item :deep(a:not(.not-prose)) {
	color: var(--foreground);
	font-weight: 700;
	text-decoration: underline;
	text-decoration-color: color-mix(in oklab, var(--primary) 45%, transparent);
	text-decoration-thickness: 2px;
	text-underline-offset: 4px;
	transition: color 0.15s, text-decoration-color 0.15s, text-decoration-thickness 0.15s;
}

.uv-blog-list-item :deep(a:not(.not-prose):hover) {
	color: var(--primary);
	text-decoration-color: var(--primary);
	text-decoration-thickness: 3px;
}
</style>
