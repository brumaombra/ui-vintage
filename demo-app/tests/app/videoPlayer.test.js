import { afterEach, describe, expect, it } from 'vitest';
import { mountSuspended } from '@nuxt/test-utils/runtime';
import { VideoPlayer } from '@brumaombra/ui-vintage/video-player';

// A video file that loads only its poster with the page, and the player once played
describe('VideoPlayer', () => {
	let wrapper;

	// Mount a video with its file, poster and title
	const mountVideo = async (props = {}) => {
		wrapper = await mountSuspended(VideoPlayer, { props: { src: '/videos/intro.mp4', poster: '/videos/intro.webp', title: 'The course intro', ...props }, attachTo: document.body });
	};

	// Unmount the video
	afterEach(() => {
		wrapper?.unmount();
	});

	// Nothing of the video but the poster loads with the page: no player, and the poster is lazy
	it('shows only a lazy poster before it is played', async () => {
		await mountVideo();

		// Expect no player, and the poster loaded lazily with the title as its description
		expect(wrapper.find('video').exists()).toBe(false);
		const image = wrapper.find('img');
		expect(image.attributes('src')).toBe('/videos/intro.webp');
		expect(image.attributes('loading')).toBe('lazy');
		expect(image.attributes('alt')).toBe('The course intro');
	});

	// Without JavaScript the play button still takes the visitor to the video, and the length shows next to the title
	it('links the play button to the video file and shows its length', async () => {
		await mountVideo({ duration: 65 });

		// Expect a link to the file, named after the video, and the length as minutes and seconds
		const link = wrapper.find('a');
		expect(link.attributes('href')).toBe('/videos/intro.mp4');
		expect(link.attributes('aria-label')).toContain('The course intro');
		expect(link.text()).toContain('1:05');
	});

	// Pressing play swaps the poster for the player, with its captions on and the focus on it
	it('loads the player with its captions when played', async () => {
		await mountVideo({ captions: '/videos/intro.vtt', captionsLabel: 'English', crossorigin: 'anonymous' });

		// Press play
		await wrapper.find('a').trigger('click');

		// Expect the player with the file, the captions shown by default, CORS asked for, the focus and the playing state
		const player = wrapper.find('video');
		expect(player.exists()).toBe(true);
		expect(player.find('source').attributes('src')).toBe('/videos/intro.mp4');
		expect(player.attributes('crossorigin')).toBe('anonymous');
		const track = player.find('track');
		expect(track.attributes('src')).toBe('/videos/intro.vtt');
		expect(track.attributes('srclang')).toBe('en');
		expect(track.attributes('label')).toBe('English');
		expect(track.attributes('default')).toBeDefined();
		expect(document.activeElement).toBe(player.element);
		expect(wrapper.find('img').exists()).toBe(false);
		expect(wrapper.find('[data-slot="video-player"]').attributes('data-state')).toBe('playing');
	});

	// A video at the top of the page loads its poster at once, with a high priority
	it('loads the poster eagerly with priority', async () => {
		await mountVideo({ priority: true });

		// Expect an eager, high-priority poster
		const image = wrapper.find('img');
		expect(image.attributes('loading')).toBe('eager');
		expect(image.attributes('fetchpriority')).toBe('high');
	});
});
