import { describe, expect, it } from 'vitest';
import { readKeyboardSpace } from '../../../src/lib/keyboard-space';

// Where a panel at the bottom of the screen fits
describe('readKeyboardSpace', () => {
	// The keyboard hides the bottom of the page: the panel goes above it, no taller than what stays visible
	it('fits the panel above the keyboard', () => {
		expect(readKeyboardSpace({ windowHeight: 700, visibleHeight: 400, offsetTop: 0, scale: 1 })).toEqual({ bottom: 300, maxHeight: 400 });
	});

	// The browser can also move the visible part of the page down to show a field: the panel follows it
	it('follows the visible part of the page', () => {
		expect(readKeyboardSpace({ windowHeight: 700, visibleHeight: 400, offsetTop: 120, scale: 1 })).toEqual({ bottom: 180, maxHeight: 400 });
		expect(readKeyboardSpace({ windowHeight: 700, visibleHeight: 400, offsetTop: 320, scale: 1 })).toEqual({ bottom: 0, maxHeight: 400 });
	});

	// Without a keyboard nothing changes: the bars of the browser hide less, and a page zoomed in shows less too
	it('ignores the bars of the browser and a zoomed page', () => {
		expect(readKeyboardSpace({ windowHeight: 700, visibleHeight: 700, offsetTop: 0, scale: 1 })).toBeNull();
		expect(readKeyboardSpace({ windowHeight: 700, visibleHeight: 640, offsetTop: 0, scale: 1 })).toBeNull();
		expect(readKeyboardSpace({ windowHeight: 700, visibleHeight: 350, offsetTop: 100, scale: 2 })).toBeNull();
	});
});