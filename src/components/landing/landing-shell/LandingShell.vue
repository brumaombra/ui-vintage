<script setup lang="ts">
import { computed, useSlots, type HTMLAttributes } from 'vue';
import BackgroundGrid from '../../background-grid/BackgroundGrid.vue';
import { cn } from '../../../lib/utils';

// Props
const props = withDefaults(defineProps<{
	showBackground?: boolean;
	rootClass?: HTMLAttributes['class'];
	navbarClass?: HTMLAttributes['class'];
	mainClass?: HTMLAttributes['class'];
	footerClass?: HTMLAttributes['class'];
}>(), {
	showBackground: true
});

const slots = useSlots();

// Determine if any structured slots are provided.
const hasStructuredSlots = computed(() => {
	return Boolean(slots.navbar || slots.content || slots.footer);
});
</script>

<template>
	<!-- Clip the horizontal overflow of decorations (glows, marquees), so the page never scrolls sideways on mobile -->
	<div :class="cn('relative flex min-h-screen flex-col overflow-x-clip bg-background text-foreground', props.rootClass)">
		<!-- Background grid -->
		<BackgroundGrid v-if="props.showBackground" />

		<!-- If structured slots are provided, render them -->
		<template v-if="hasStructuredSlots">
			<!-- Navbar -->
			<div :class="cn('contents', props.navbarClass)">
				<slot name="navbar" />
			</div>

			<!-- Main content -->
			<main :class="cn('relative z-10 flex-1', props.mainClass)">
				<slot name="content">
					<slot />
				</slot>
			</main>

			<!-- Footer (a plain container: the footer in the slot, such as LandingFooter, is the footer element of the page) -->
			<div :class="cn('relative z-10', props.footerClass)">
				<slot name="footer" />
			</div>
		</template>

		<!-- If no structured slots, render default slot directly -->
		<template v-else>
			<slot />
		</template>
	</div>
</template>