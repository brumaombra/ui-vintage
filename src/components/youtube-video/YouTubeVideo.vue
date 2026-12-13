<script setup lang="ts">
import { NuxtImg } from '#components';
import { computed, nextTick, ref } from 'vue';
import type { HTMLAttributes } from 'vue';
import { useI18n } from 'vue-i18n';
import PlayIcon from '@hugeicons/core-free-icons/PlayIcon';
import YoutubeIcon from '@hugeicons/core-free-icons/YoutubeIcon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { cn } from '../../lib/utils';

// Props
const props = withDefaults(defineProps<{
	videoId: string;
	title: string;
	thumbnail?: string; // An image of the app instead of the YouTube thumbnail
	thumbnailAlt?: string; // Description of the thumbnail (the title when missing)
	start?: number; // Second the video starts from
	/** @default false */
	priority?: boolean; // Load the thumbnail at once, with a high priority (a video at the top of the page)
	class?: HTMLAttributes['class'];
}>(), {
	thumbnail: '',
	thumbnailAlt: '',
	start: 0,
	priority: false
});

const { t } = useI18n();
const isPlaying = ref(false);
const playerRef = ref<HTMLIFrameElement | null>(null);

// Hosts the player connects to once played, warmed up on the first hover or focus
const PLAYER_HOSTS = ['https://www.youtube-nocookie.com', 'https://www.google.com'];
let isWarmedUp = false;

// Page of the video on YouTube (where the link goes without JavaScript, or with a middle click)
const watchUrl = computed(() => `https://www.youtube.com/watch?v=${props.videoId}${props.start ? `&t=${props.start}s` : ''}`);

// Player address: the privacy-enhanced domain, playing at once (the visitor already clicked play)
const playerUrl = computed(() => {
	const query = new URLSearchParams({ autoplay: '1', rel: '0', ...(props.start ? { start: String(props.start) } : {}) });
	return `https://www.youtube-nocookie.com/embed/${props.videoId}?${query}`;
});

// Thumbnail: the app's image, or the largest one YouTube makes (resized by Nuxt Image, which the module allows for img.youtube.com)
const thumbnailUrl = computed(() => props.thumbnail || `https://img.youtube.com/vi/${props.videoId}/maxresdefault.jpg`);

// Open the connections to the player before the click, so it starts sooner
const warmUpPlayer = () => {
	if (isWarmedUp) return;
	isWarmedUp = true;

	// Add a preconnect link for each host (once per page, however many videos it has)
	for (const host of PLAYER_HOSTS) {
		if (document.head.querySelector(`link[rel="preconnect"][href="${host}"]`)) continue;
		const link = document.createElement('link');
		link.rel = 'preconnect';
		link.href = host;
		document.head.append(link);
	}
};

// Swap the thumbnail for the player, and move the focus to it (the link that had it is gone)
const playVideo = async () => {
	isPlaying.value = true;
	await nextTick();
	playerRef.value?.focus();
};
</script>

<template>
	<div data-slot="youtube-video" :data-state="isPlaying ? 'playing' : 'idle'" :class="cn('relative w-full overflow-hidden rounded border border-border bg-card shadow-elevated-md has-focus-visible:ring-[3px] has-focus-visible:ring-ring/45', props.class)">
		<div class="relative aspect-video w-full bg-black">
			<!-- Player, only once played -->
			<iframe v-if="isPlaying" ref="playerRef" :src="playerUrl" :title="props.title" class="absolute inset-0 size-full border-0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen />

			<!-- Thumbnail with the play button (a link to YouTube without JavaScript) -->
			<a v-else :href="watchUrl" :aria-label="t('uiVintage.youtubeVideo.play', { title: props.title })" class="group/video absolute inset-0 block cursor-pointer focus-visible:outline-none" @click.prevent="playVideo" @pointerenter="warmUpPlayer" @focus="warmUpPlayer">
				<!-- Thumbnail -->
				<NuxtImg :src="thumbnailUrl" :alt="props.thumbnailAlt || props.title" width="1280" height="720" format="webp" quality="60" sizes="100vw lg:880px" densities="1" :loading="props.priority ? 'eager' : 'lazy'" :fetchpriority="props.priority ? 'high' : 'auto'" :preload="props.priority ? { fetchPriority: 'high' } : false" decoding="async" class="absolute inset-0 size-full object-cover transition-[scale] duration-700 ease-out-expo group-hover/video:scale-[1.03]" />

				<!-- Scrim, darker at the bottom so the title reads on any thumbnail -->
				<span aria-hidden="true" class="absolute inset-0 bg-linear-to-t from-black/70 via-black/0 to-black/0 transition-colors duration-300 group-hover/video:via-black/15" />

				<!-- Play button, in the brand color -->
				<span aria-hidden="true" class="absolute inset-0 flex items-center justify-center">
					<span class="flex size-14 items-center justify-center rounded bg-primary text-primary-foreground shadow-elevated-lg transition-[scale] duration-300 ease-spring group-hover/video:scale-110 group-focus-visible/video:scale-110 md:size-16">
						<HugeiconsIcon :icon="PlayIcon" class="ml-0.5 size-6 md:size-7" />
					</span>
				</span>

				<!-- YouTube logo and title -->
				<span aria-hidden="true" class="absolute inset-x-0 bottom-0 flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white md:px-5 md:py-4">
					<HugeiconsIcon :icon="YoutubeIcon" class="size-5 shrink-0 text-[#ff0033]" />
					<span class="truncate">{{ props.title }}</span>
				</span>
			</a>
		</div>
	</div>
</template>