<script setup>
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { BlogPostsPage } from '@brumaombra/ui-vintage/blog';
import { createSEOMetatags, createPageSchema } from '~/composables/useUtils.js';

const { t, locale } = useI18n();
const localeHead = useLocaleHead();
const localePath = useLocalePath();
const route = useRoute();
const { slug } = route.params;
const currentPage = ref(1);
const postsPerPage = 9;
const isLoading = ref(false);

// Fetch prerendered category page data
const { data: categoryData } = await useAsyncData(`category-${slug}-${locale.value}-posts`, async () => {
	try {
		// Execute queries in parallel
		const [categoryPost, posts, totalPostsCount] = await Promise.all([
			queryCollection('blog').select('categoryText').where('categorySlug', '=', slug).where('language', '=', locale.value).first(),
			queryCollection('blog').select('title', 'description', 'image', 'categoryText', 'path').where('language', '=', locale.value).where('categorySlug', '=', slug).order('datePublished', 'DESC').limit(postsPerPage).all(),
			queryCollection('blog').where('categorySlug', '=', slug).where('language', '=', locale.value).count()
		]);

		// Return the data
		return {
			categoryTitle: categoryPost?.categoryText || slug,
			posts,
			totalPosts: totalPostsCount || 0
		};
	} catch (error) {
		console.error('Error loading posts:', error);
		return {
			categoryTitle: slug,
			posts: [],
			totalPosts: 0
		};
	}
});

// Show the error page (with a real 404 status) for categories without posts
if (!categoryData.value?.totalPosts) {
	throw createError({ statusCode: 404, statusMessage: 'Category not found', fatal: true });
}

// Initialize reactive states
const categoryTitle = categoryData.value?.categoryTitle || slug;
const posts = ref(categoryData.value?.posts || []);
const totalPosts = categoryData.value?.totalPosts || 0;
const hasMorePosts = ref(posts.value.length < totalPosts);

// Load more posts (client-side)
const loadMorePosts = async () => {
	isLoading.value = true;
	try {
		const nextPage = currentPage.value + 1; // The page counter moves only once the page has loaded, or a failed load would skip a page
		const morePosts = await queryCollection('blog').select('title', 'description', 'image', 'categoryText', 'path').where('categorySlug', '=', slug).where('language', '=', locale.value).order('datePublished', 'DESC').skip((nextPage - 1) * postsPerPage).limit(postsPerPage).all();
		currentPage.value = nextPage;
		if (morePosts.length === 0) {
			hasMorePosts.value = false;
		} else {
			posts.value = [...posts.value, ...morePosts];
			hasMorePosts.value = currentPage.value * postsPerPage < totalPosts;
		}
	} catch (error) {
		console.error('Error loading more posts:', error);
	} finally {
		isLoading.value = false;
	}
};

// Define SEO metadata
useSeoMeta(createSEOMetatags({
	title: t('seo.blog.category.title', { category: categoryTitle }),
	description: t('seo.blog.category.description', { category: categoryTitle }),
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
		title: t('seo.blog.category.title', { category: categoryTitle }),
		description: t('seo.blog.category.description', { category: categoryTitle }),
		url: route.path,
		breadcrumbs: [
			{ name: t('seo.home.breadcrumb'), item: localePath('/') },
			{ name: t('seo.blog.breadcrumb'), item: localePath('/blog') },
			{ name: t('seo.categories.breadcrumb'), item: localePath('/blog/categories') },
			{ name: categoryTitle, item: route.path }
		]
	})
});

// Define page metadata
definePageMeta({
	layout: 'landing'
});
</script>

<template>
	<!-- Posts of a category -->
	<BlogPostsPage section="categories"
		:title="categoryTitle"
		:description="t('blog.categories.singleCategoryDescription', { category: categoryTitle })"
		:posts="posts"
		:total-posts="totalPosts"
		:current-page="currentPage"
		:posts-per-page="postsPerPage"
		:has-more-posts="hasMorePosts"
		:is-loading="isLoading"
		@load-more="loadMorePosts" />
</template>