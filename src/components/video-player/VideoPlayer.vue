<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import type { HTMLAttributes } from 'vue';
import { useI18n } from 'vue-i18n';
import PlayIcon from '@hugeicons/core-free-icons/PlayIcon';
import Video01Icon from '@hugeicons/core-free-icons/Video01Icon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { cn } from '../../lib/utils';

// Props
const props = withDefaults(defineProps<{
	src: string; // Address of the video file
	title: string;
	poster: string; // Image shown before the video is played
	posterAlt?: string; // Description of the poster (the title when missing)
	/** @default 'video/mp4' */
	type?: string; // Type of the video file
	captions?: string; // Address of the WebVTT captions, shown by default
	/** @default 'en' */
	captionsLanguage?: string; // Language of the captions
	captionsLabel?: string; // Name of the captions in the player's menu (the language when missing)
	crossorigin?: 'anonymous' | 'use-credentials'; // Ask for the files with CORS (needed for captions on another domain, which must allow the site)
	duration?: number; // Length of the video in seconds, shown next to the title
	/** @default false */
	priority?: boolean; // Load the poster at once, with a high priority (a video at the top of the page)
	class?: HTMLAttributes['class'];
}>(), {
	posterAlt: '',
	type: 'video/mp4',
	captions: '',
	captionsLanguage: 'en',
	captionsLabel: '',
	crossorigin: undefined,
	duration: undefined,
	priority: false
});

const { t } = useI18n();
const isPlaying = ref(false);
const videoRef = ref<HTMLVideoElement | null>(null);

// Length shown next to the title, as minutes and seconds (1:05)
const durationText = computed(() => {
	if (!props.duration) return '';
	const seconds = Math.floor(props.duration); // Rounded down, like the player's own clock
	return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
});

// Swap the poster for the player, play it at once and move the focus to it (the link that had it is gone)
const playVideo = async () => {
	isPlaying.value = true;
	await nextTick();
	videoRef.value?.focus();
	videoRef.value?.play().catch(() => {}); // A browser that refuses still shows the player's own play button
};
</script>

<template>
	<div data-slot="video-player" :data-state="isPlaying ? 'playing' : 'idle'" :class="cn('relative w-full overflow-hidden rounded border border-border bg-card shadow-elevated-md has-focus-visible:ring-[3px] has-focus-visible:ring-ring/45', props.class)">
		<div class="relative aspect-video w-full bg-black">
			<!-- Player, only once played (nothing of the video loads before) -->
			<video v-if="isPlaying" ref="videoRef" :poster="props.poster" :aria-label="props.title" :crossorigin="props.crossorigin" class="absolute inset-0 size-full focus-visible:outline-none" controls autoplay playsinline preload="auto">
				<source :src="props.src" :type="props.type" />
				<track v-if="props.captions" :src="props.captions" kind="captions" :srclang="props.captionsLanguage" :label="props.captionsLabel || props.captionsLanguage" default />
			</video>

			<!-- Poster with the play button (a link to the video file without JavaScript) -->
			<a v-else :href="props.src" :aria-label="t('uiVintage.videoPlayer.play', { title: props.title })" class="group/video absolute inset-0 block cursor-pointer focus-visible:outline-none" @click.prevent="playVideo">
				<!-- Poster -->
				<img :src="props.poster" :alt="props.posterAlt || props.title" width="1280" height="720" :loading="props.priority ? 'eager' : 'lazy'" :fetchpriority="props.priority ? 'high' : 'auto'" decoding="async" class="absolute inset-0 size-full object-cover transition-[scale] duration-700 ease-out-expo group-hover/video:scale-[1.03]" />

				<!-- Scrim, darker at the bottom so the title reads on any poster -->
				<span aria-hidden="true" class="absolute inset-0 bg-linear-to-t from-black/70 via-black/0 to-black/0 transition-colors duration-300 group-hover/video:via-black/15" />

				<!-- Play button, in the brand color -->
				<span aria-hidden="true" class="absolute inset-0 flex items-center justify-center">
					<span class="flex size-14 items-center justify-center rounded bg-primary text-primary-foreground shadow-elevated-lg transition-[scale] duration-300 ease-spring group-hover/video:scale-110 group-focus-visible/video:scale-110 md:size-16">
						<HugeiconsIcon :icon="PlayIcon" class="ml-0.5 size-6 md:size-7" />
					</span>
				</span>

				<!-- Video icon, title and length -->
				<span aria-hidden="true" class="absolute inset-x-0 bottom-0 flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white md:px-5 md:py-4">
					<HugeiconsIcon :icon="Video01Icon" class="size-5 shrink-0" />
					<span class="truncate">{{ props.title }}</span>
					<span v-if="durationText" class="ml-auto shrink-0 tabular-nums text-white/80">{{ durationText }}</span>
				</span>
			</a>
		</div>
	</div>
</template>
