<script setup lang="ts">
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';

// Props
const props = defineProps<{
	to: string;
	label: string;
}>();
</script>

<template>
	<!-- Link to the full list of a blog section (the path is localized) -->
	<NuxtLinkLocale :to="props.to" class="group/view inline-flex items-center gap-2 rounded px-1 text-sm font-bold text-foreground underline decoration-primary decoration-2 underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45">
		{{ props.label }}
		<HugeiconsIcon :icon="ArrowRight01Icon" class="size-4 text-primary transition-[translate] duration-300 ease-spring group-hover/view:translate-x-1" />
	</NuxtLinkLocale>
</template>