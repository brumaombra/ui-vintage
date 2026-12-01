<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { BlogPostsPage, slugify } from '@brumaombra/ui-vintage/blog';
import { createSEOMetatags, createPageSchema } from '~/composables/useUtils.js';

const { t, locale } = useI18n();
const localeHead = useLocaleHead();
const localePath = useLocalePath();
const route = useRoute();
const { slug } = route.params;
const currentPage = ref(1);
const postsPerPage = 9;
const isLoading = ref(false);

// Keep posts whose tags match the current tag slug
const filterPostsByTag = posts => {
	return posts.filter(post => (post.tags || []).some(tag => slugify(tag) === slug));
};

// Fetch prerendered tag page data
const { data: tagData } = await useAsyncData(`tag-${slug}-${locale.value}-posts`, async () => {
	try {
		// Execute the tag query
		const allPosts = await queryCollection('blog').select('title', 'description', 'image', 'categoryText', 'path', 'tags').where('language', '=', locale.value).order('datePublished', 'DESC').all();
		const matchingPosts = filterPostsByTag(allPosts);
		const matchingTag = matchingPosts.flatMap(post => post.tags || []).find(tag => slugify(tag) === slug);

		// Return the data
		return {
			tagTitle: matchingTag || slug,
			posts: matchingPosts.slice(0, postsPerPage),
			totalPosts: matchingPosts.length
		};
	} catch (error) {
		console.error('Error loading posts:', error);
		return {
			tagTitle: slug,
			posts: [],
			totalPosts: 0
		};
	}
});

// Show the error page (with a real 404 status) for tags without posts
if (!tagData.value?.totalPosts) {
	throw createError({ statusCode: 404, statusMessage: 'Tag not found', fatal: true });
}

// Initialize reactive states
const tagTitle = tagData.value?.tagTitle || slug;
const posts = ref(tagData.value?.posts || []);
const totalPosts = tagData.value?.totalPosts || 0;
const hasMorePosts = ref(posts.value.length < totalPosts);

// Load more posts (client-side)
const loadMorePosts = async () => {
	isLoading.value = true;
	try {
		const nextPage = currentPage.value + 1; // The page counter moves only once the page has loaded, or a failed load would count a page that isn't shown
		const allPosts = await queryCollection('blog').select('title', 'description', 'image', 'categoryText', 'path', 'tags').where('language', '=', locale.value).order('datePublished', 'DESC').all();
		const matchingPosts = filterPostsByTag(allPosts);
		const nextPosts = matchingPosts.slice(0, nextPage * postsPerPage);
		currentPage.value = nextPage;

		posts.value = nextPosts;
		hasMorePosts.value = nextPosts.length < matchingPosts.length;
	} catch (error) {
		console.error('Error loading more posts:', error);
	} finally {
		isLoading.value = false;
	}
};

// Define SEO metadata
useSeoMeta(createSEOMetatags({
	title: t('seo.blog.tag.title', { tag: tagTitle }),
	description: t('seo.blog.tag.description', { tag: tagTitle }),
	url: route.path
}));

// Define head metadata
useHead({
	// HTML attributes
	htmlAttrs: {
		lang: localeHead.value.htmlAttrs.lang, // Language
		dir: localeHead.value.htmlAttrs.dir // Text direction
	},

	// Hreflang attributes for different languages
	link: [...(localeHead.value.link || [])],

	// JSON-LD schema for the page
	...createPageSchema({
		title: t('seo.blog.tag.title', { tag: tagTitle }),
		description: t('seo.blog.tag.description', { tag: tagTitle }),
		url: route.path,
		breadcrumbs: [
			{ name: t('seo.home.breadcrumb'), item: localePath('/') },
			{ name: t('seo.blog.breadcrumb'), item: localePath('/blog') },
			{ name: t('seo.tags.breadcrumb'), item: localePath('/blog/tags') },
			{ name: tagTitle, item: route.path }
		]
	})
});

// Define page metadata
definePageMeta({
	layout: 'landing'
});
</script>

<template>
	<!-- Posts with a tag -->
	<BlogPostsPage section="tags"
		:title="tagTitle"
		:description="t('blog.tags.singleTagDescription', { tag: tagTitle })"
		:posts="posts"
		:total-posts="totalPosts"
		:current-page="currentPage"
		:posts-per-page="postsPerPage"
		:has-more-posts="hasMorePosts"
		:is-loading="isLoading"
		@load-more="loadMorePosts" />
</template>