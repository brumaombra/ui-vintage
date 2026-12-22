<script setup lang="ts">
import { HugeiconsIcon } from '@hugeicons/vue';
import type { HugeiconsIconDefinition } from '../../lib/common-types';

// Props (a section of the facts card of a term page, with an optional icon before its title)
const props = withDefaults(defineProps<{
	title: string;
	icon?: HugeiconsIconDefinition | null;
}>(), {
	icon: null
});
</script>

<template>
	<section data-slot="glossary-fact-section" class="p-5">
		<h2 class="flex items-center gap-2 text-sm font-bold text-foreground">
			<HugeiconsIcon v-if="props.icon" :icon="props.icon" class="size-4 text-primary" aria-hidden="true" />
			{{ props.title }}
		</h2>
		<slot />
	</section>
</template>