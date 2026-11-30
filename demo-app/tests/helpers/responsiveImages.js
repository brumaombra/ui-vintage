// Width the browser gives an image on a screen of the given width, read from its sizes attribute, like "(max-width: 1023px) 100vw, 896px"
export const readSlotWidth = ({ sizes, screenWidth }) => {
	// Go through the sizes in order: the first one whose media condition matches the screen wins (the last one has none)
	for (const entry of sizes.split(',').map(part => part.trim())) {
		const [, maxWidth, value, unit] = entry.match(/^(?:\(max-width: (\d+)px\)\s+)?(\d+)(px|vw)$/) || [];
		if (!value) throw new Error(`Unexpected size: ${entry}`);
		if (maxWidth && screenWidth > Number(maxWidth)) continue;

		// Return the width in pixels
		return unit === 'vw' ? Number(value) / 100 * screenWidth : Number(value);
	}

	// No size matched the screen
	throw new Error(`No size for a ${screenWidth}px screen in "${sizes}"`);
};

// Width of the file the browser loads for an image: the narrowest one of the srcset that covers the slot at the pixel density of the screen, or the widest one
export const readLoadedWidth = ({ sizes, srcset, screenWidth, density = 1 }) => {
	const neededWidth = readSlotWidth({ sizes, screenWidth }) * density;
	const widths = srcset.split(',').map(candidate => Number(candidate.trim().match(/ (\d+)w$/)[1])).sort((first, second) => first - second);

	// Return the first file wide enough
	return widths.find(width => width >= neededWidth) ?? widths.at(-1);
};