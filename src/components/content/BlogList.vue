<script setup lang="ts">
import { Card } from '../ui/card';
import BlogListItem from './BlogListItem.vue';
import { provideBlogListVariant, type BlogListVariant } from './blog-list-context';

// Props
const props = withDefaults(defineProps<{
	items?: string[];
	variant?: BlogListVariant;
}>(), {
	items: () => [],
	variant: 'checkmark'
});

// Share the marker with the items, the ones of the slot included
provideBlogListVariant(() => props.variant);
</script>

<template>
	<div class="not-prose my-6 sm:my-8">
		<Card data-aos="blur-up" class="gap-0! py-0! overflow-hidden">
			<!-- A numbered list is an ordered list, the others are not -->
			<component :is="props.variant === 'numbered' ? 'ol' : 'ul'" class="divide-y divide-border [counter-reset:uv-blog-list]">
				<!-- Items written as rich content (Markdown lists), or given as plain strings -->
				<slot>
					<BlogListItem v-for="(item, index) in props.items" :key="index">{{ item }}</BlogListItem>
				</slot>
			</component>
		</Card>
	</div>
</template>
