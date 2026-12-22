import { useResizeObserver } from '@vueuse/core';
import { computed, ref, type Ref } from 'vue';

// Overflow that is only rounding: nothing to scroll
const ROUNDING_PX = 1;

// Focus mark of a box that scrolls, drawn inside it because the card around it cuts what goes past its edges
export const scrollFocusClasses = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring';

// Tab stop of a box that scrolls, so the keyboard can move it in every browser (Safari doesn't focus it by itself). Only while the content overflows: a box that fits is not a stop
export const useScrollTabIndex = (box: Ref<HTMLElement | null>) => {
	const isOverflowing = ref(false);
	const content = computed(() => box.value?.firstElementChild as HTMLElement | null | undefined);

	// Compare the content with the box each time one of them changes size
	useResizeObserver([box, content], () => {
		const element = box.value;
		isOverflowing.value = !!element && (element.scrollWidth - element.clientWidth > ROUNDING_PX || element.scrollHeight - element.clientHeight > ROUNDING_PX);
	});

	return computed(() => isOverflowing.value ? 0 : undefined);
};