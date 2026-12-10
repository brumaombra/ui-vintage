import type { InjectionKey, Ref } from 'vue';
import { computed, inject, provide } from 'vue';

// Marker of each item of a BlogList
export type BlogListVariant = 'circle' | 'checkmark' | 'numbered' | 'cross';

const blogListContextKey: InjectionKey<Ref<BlogListVariant>> = Symbol('uv-blog-list');

// Share the marker of a BlogList with the items written in its slot
export const provideBlogListVariant = (getVariant: () => BlogListVariant) => {
	const variant = computed(getVariant);
	provide(blogListContextKey, variant);
	return variant;
};

// Marker of the surrounding BlogList (checkmarks when the item is used on its own)
export const useBlogListVariant = () => {
	const variant = inject(blogListContextKey, null);
	return computed(() => variant?.value ?? 'checkmark');
};
