import { afterEach, describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { YouTubeVideo } from '@brumaombra/ui-vintage/youtube-video';

// A YouTube video that loads only its thumbnail with the page, and the player once played
describe('YouTubeVideo', () => {
	let wrapper;

	// Mount a video with its id and title
	const mountVideo = async (props = {}) => {
		wrapper = await mountSuspended(YouTubeVideo, { props: { videoId: 'abc123', title: 'Compound interest', ...props }, attachTo: document.body });
	};

	// Unmount the video and remove the preconnect links it added
	afterEach(() => {
		wrapper?.unmount();
		document.head.querySelectorAll('link[rel="preconnect"]').forEach(link => link.remove());
	});

	// Nothing from YouTube but the thumbnail loads with the page: no player, and the thumbnail is lazy
	it('shows only a lazy thumbnail before it is played', async () => {
		await mountVideo();

		// Expect no player, and the YouTube thumbnail loaded lazily with the title as its description
		expect(wrapper.find('iframe').exists()).toBe(false);
		const image = wrapper.find('img');
		expect(image.attributes('src')).toContain('img.youtube.com/vi/abc123/maxresdefault.jpg');
		expect(image.attributes('loading')).toBe('lazy');
		expect(image.attributes('alt')).toBe('Compound interest');
	});

	// Without JavaScript the play button still takes the visitor to the video
	it('links the play button to the video on YouTube', async () => {
		await mountVideo({ start: 42 });

		// Expect a link to the watch page at the start time, named after the video
		const link = wrapper.find('a');
		expect(link.attributes('href')).toBe('https://www.youtube.com/watch?v=abc123&t=42s');
		expect(link.attributes('aria-label')).toContain('Compound interest');
	});

	// Pressing play swaps the thumbnail for the privacy-enhanced player, which plays at once and takes the focus
	it('loads the privacy-enhanced player when played', async () => {
		await mountVideo({ start: 42 });

		// Press play
		await wrapper.find('a').trigger('click');

		// Expect the player on youtube-nocookie.com, autoplaying from the start time, focused and named after the video
		const player = wrapper.find('iframe');
		expect(player.exists()).toBe(true);
		expect(player.attributes('src')).toBe('https://www.youtube-nocookie.com/embed/abc123?autoplay=1&rel=0&start=42');
		expect(player.attributes('title')).toBe('Compound interest');
		expect(document.activeElement).toBe(player.element);
		expect(wrapper.find('img').exists()).toBe(false);
		expect(wrapper.find('[data-slot="youtube-video"]').attributes('data-state')).toBe('playing');
	});

	// Hovering the button opens the connections to the player before the click, only once
	it('warms up the player connections once on hover', async () => {
		await mountVideo();

		// Hover the button twice
		await wrapper.find('a').trigger('pointerenter');
		await wrapper.find('a').trigger('pointerenter');

		// Expect one preconnect link to the player domain
		const links = [...document.head.querySelectorAll('link[rel="preconnect"]')].map(link => link.href);
		expect(links.filter(href => href.startsWith('https://www.youtube-nocookie.com')).length).toBe(1);
	});

	// A video at the top of the page loads its thumbnail at once, with a high priority
	it('loads the thumbnail eagerly with priority', async () => {
		await mountVideo({ priority: true });

		// Expect an eager, high-priority thumbnail
		const image = wrapper.find('img');
		expect(image.attributes('loading')).toBe('eager');
		expect(image.attributes('fetchpriority')).toBe('high');
	});

	// An image of the app replaces the YouTube thumbnail, with its own description
	it('uses a thumbnail of the app when given', async () => {
		await mountVideo({ thumbnail: '/images/cover.jpg', thumbnailAlt: 'A chart of savings' });

		// Expect the app's image and description
		const image = wrapper.find('img');
		expect(image.attributes('src')).toContain('/images/cover.jpg');
		expect(image.attributes('alt')).toBe('A chart of savings');
	});
});