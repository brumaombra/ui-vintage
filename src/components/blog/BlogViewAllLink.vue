<script setup lang="ts">
import type { HTMLAttributes } from 'vue';
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import type { HugeiconsIconDefinition } from '../../lib/common-types';
import { cn } from '../../lib/utils';

// Props (to: the page it opens, left out when a parent is already the link, such as a card; icon: the arrow, swapped for an external link)
const props = withDefaults(defineProps<{
	to?: string;
	label: string;
	icon?: HugeiconsIconDefinition;
	class?: HTMLAttributes['class'];
}>(), {
	to: undefined,
	icon: () => ArrowRight01Icon,
	class: undefined
});

// Look of the label, shared by the link and by the label inside a parent link (only the link pads its sides, for its focus ring)
const labelClasses = 'group/view inline-flex items-center gap-1.5 rounded text-xs font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-[5px] sm:text-sm';
</script>

<template>
	<!-- Link to the full list of a section, or to one item (the path is localized) -->
	<NuxtLinkLocale v-if="props.to" :to="props.to" :class="cn(labelClasses, 'px-1 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45', props.class)">
		{{ props.label }}
		<HugeiconsIcon :icon="props.icon" class="size-4 text-primary transition-[translate] duration-300 ease-spring group-hover/view:translate-x-1" />
	</NuxtLinkLocale>

	<!-- The same label inside a parent link (a card): the arrow moves when the parent is hovered -->
	<span v-else :class="cn(labelClasses, props.class)">
		{{ props.label }}
		<HugeiconsIcon :icon="props.icon" class="size-4 text-primary transition-[translate] duration-300 ease-spring group-hover:translate-x-1 group-hover/view:translate-x-1" />
	</span>
</template>
