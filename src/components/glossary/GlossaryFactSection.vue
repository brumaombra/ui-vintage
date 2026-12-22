<script setup lang="ts">
import ArrowRight01Icon from '@hugeicons/core-free-icons/ArrowRight01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import type { HugeiconsIconDefinition } from '../../lib/common-types';

// Props (a section of the facts card of a term page: its title, with an optional icon, and a list of links or the content of the slot)
const props = withDefaults(defineProps<{
	title: string;
	icon?: HugeiconsIconDefinition | null;
	links?: Array<{
		to: string;
		label: string;
	}>;
}>(), {
	icon: null,
	links: () => []
});
</script>

<template>
	<section data-slot="glossary-fact-section" class="p-5">
		<!-- Title -->
		<h2 class="flex items-center gap-2 text-sm font-bold text-foreground">
			<HugeiconsIcon v-if="props.icon" :icon="props.icon" class="size-4 text-primary" aria-hidden="true" />
			{{ props.title }}
		</h2>

		<!-- Links to other pages (the paths are localized) -->
		<ul v-if="props.links.length" class="mt-2">
			<li v-for="link in props.links" :key="link.to">
				<NuxtLinkLocale :to="link.to" class="group flex items-center justify-between gap-2 py-1.5 text-sm font-semibold text-foreground hover:text-primary">
					{{ link.label }}
					<HugeiconsIcon :icon="ArrowRight01Icon" class="size-4 text-primary transition-[translate] group-hover:translate-x-0.5" />
				</NuxtLinkLocale>
			</li>
		</ul>

		<!-- Other content -->
		<slot />
	</section>
</template>