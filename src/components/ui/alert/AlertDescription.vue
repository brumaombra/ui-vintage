<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import { cn } from '../../../lib/utils';

// Props
const props = defineProps<{
	class?: HTMLAttributes['class'];
}>();
</script>

<template>
	<div data-slot="alert-description" :class="cn(
		'col-start-2 grid justify-items-start gap-1 [&_p]:leading-relaxed',
		// Under a title, the text takes the full width on phones instead of leaving a gap below the icon
		'max-sm:[[data-slot=alert-title]~&]:col-span-full max-sm:[[data-slot=alert-title]~&]:mt-1',
		props.class
	)">
		<slot />
	</div>
</template>