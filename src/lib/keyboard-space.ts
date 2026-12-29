import { nextTick, onBeforeUnmount, shallowRef, toValue, watch } from 'vue';
import type { MaybeRefOrGetter } from 'vue';

// What the helper reads from the browser: the height of the page's window, and the part of it people see (the visual viewport)
interface ViewportInfo {
	windowHeight: number;
	visibleHeight: number;
	offsetTop: number;
	scale: number;
}

// Where a panel at the bottom of the screen fits while the keyboard is open, in pixels
export interface KeyboardSpace {
	bottom: number;
	maxHeight: number;
}

// A keyboard hides more than this: smaller differences are the bars of the browser, which come and go
const MIN_KEYBOARD_HEIGHT_PX = 100;

// Read where a panel at the bottom of the screen fits above the keyboard of a phone (it covers the page without resizing it, so the panel would stay under it). Null without a keyboard, or on a page zoomed in with two fingers, which shows less of the page too
export const readKeyboardSpace = ({ windowHeight, visibleHeight, offsetTop, scale }: ViewportInfo): KeyboardSpace | null => {
	if (scale > 1.01 || windowHeight - visibleHeight < MIN_KEYBOARD_HEIGHT_PX) return null;
	return { bottom: Math.max(0, Math.round(windowHeight - visibleHeight - offsetTop)), maxHeight: Math.round(visibleHeight) };
};

// Keep the field being typed in view (the panel gets shorter when the keyboard opens, which can leave the field below the part that shows)
const revealFocusedField = async () => {
	await nextTick();
	const element = document.activeElement;
	if (element?.matches('input, textarea, [contenteditable]')) element.scrollIntoView({ block: 'nearest' });
};

// Follow the keyboard of the phone while a panel at the bottom of the screen is open
export const useKeyboardSpace = (active: MaybeRefOrGetter<boolean>) => {
	const keyboardSpace = shallowRef<KeyboardSpace | null>(null);

	// Measure the space again (the browser also calls it when it moves the visible part of the page, with the keyboard open)
	const update = () => {
		const viewport = window.visualViewport;
		if (!viewport) return;
		const space = readKeyboardSpace({ windowHeight: window.innerHeight, visibleHeight: viewport.height, offsetTop: viewport.offsetTop, scale: viewport.scale });
		const isResized = space?.maxHeight !== keyboardSpace.value?.maxHeight;
		if (!isResized && space?.bottom === keyboardSpace.value?.bottom) return;
		keyboardSpace.value = space;
		if (space && isResized) revealFocusedField();
	};

	// Stop following it, back to the bottom of the screen
	const stop = () => {
		window.visualViewport?.removeEventListener('resize', update);
		window.visualViewport?.removeEventListener('scroll', update);
		keyboardSpace.value = null;
	};

	// Follow it only while the panel is open
	watch(() => toValue(active), isActive => {
		if (typeof window === 'undefined') return; // Nothing to follow on the server
		stop();
		if (!isActive) return;
		update();
		window.visualViewport?.addEventListener('resize', update);
		window.visualViewport?.addEventListener('scroll', update);
	}, { immediate: true });

	// A panel removed while open stops following it too
	onBeforeUnmount(stop);

	return keyboardSpace;
};