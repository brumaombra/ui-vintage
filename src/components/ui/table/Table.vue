<script setup lang="ts">
import { ref, type HTMLAttributes } from 'vue';
import { scrollFocusClasses, useScrollTabIndex } from '../../../lib/scroll-tab-index';
import { cn } from '../../../lib/utils';

// Props
const props = defineProps<{
	class?: HTMLAttributes['class'];
}>();

// Let the keyboard scroll a table wider than its box
const containerRef = ref<HTMLElement | null>(null);
const tabIndex = useScrollTabIndex(containerRef);
</script>

<template>
	<div ref="containerRef" data-slot="table-container" :tabindex="tabIndex" :class="cn('relative w-full overflow-auto', scrollFocusClasses)">
		<table data-slot="table" :class="cn('w-full caption-bottom text-sm', props.class)">
			<slot />
		</table>
	</div>
</template>