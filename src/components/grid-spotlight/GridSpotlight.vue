<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';

// Props (a decorative layer for a card: a primary-tinted grid and a soft glow)
// Without a corner the glow follows the mouse over the parent element; with a corner it stays fixed there
// The parent must be positioned (relative) and clip its overflow
const props = withDefaults(defineProps<{
	corner?: 'top-left' | 'top-right' | '';
}>(), {
	corner: ''
});

const layerRef = ref<HTMLElement | null>(null);
let parent: HTMLElement | null = null;

// Fixed position of the glow when anchored to a corner
const cornerStyle = computed(() => {
	if (props.corner === 'top-left') return { '--spot-x': '0%', '--spot-y': '0%' };
	if (props.corner === 'top-right') return { '--spot-x': '100%', '--spot-y': '0%' };
	return {};
});

// Move the spotlight to the pointer position
const handlePointerMove = (event: PointerEvent) => {
	if (event.pointerType !== 'mouse' || !layerRef.value) return;
	const rect = layerRef.value.getBoundingClientRect();
	layerRef.value.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
	layerRef.value.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
};

// Listen on the parent (only when following the pointer), so the layer itself never blocks clicks
onMounted(() => {
	if (props.corner) return;
	parent = layerRef.value?.parentElement ?? null;
	parent?.addEventListener('pointermove', handlePointerMove);
});

// Stop listening on unmount
onBeforeUnmount(() => {
	parent?.removeEventListener('pointermove', handlePointerMove);
});
</script>

<template>
	<div ref="layerRef" data-slot="grid-spotlight" class="grid-spotlight pointer-events-none absolute inset-0" :style="cornerStyle" aria-hidden="true"></div>
</template>

<style scoped>
.grid-spotlight {
	background-image:
		radial-gradient(400px circle at var(--spot-x, 80%) var(--spot-y, 30%), color-mix(in oklab, var(--primary) 12%, transparent), transparent 70%),
		linear-gradient(to right, color-mix(in oklab, var(--primary) 18%, transparent) 1px, transparent 1px),
		linear-gradient(to bottom, color-mix(in oklab, var(--primary) 18%, transparent) 1px, transparent 1px);
	background-size: auto, 20px 20px, 20px 20px;
	mask-image: radial-gradient(320px circle at var(--spot-x, 80%) var(--spot-y, 30%), black, transparent 75%);
}
</style>