<script setup>
import { useI18n } from 'vue-i18n';
import { BlogPostPage, buildCategoriesFromPosts, normalizeContentPath, sortByStableSeed } from '@brumaombra/ui-vintage/blog';
import { createSEOMetatags, createPageSchema, SITE_URL } from '~/composables/useUtils.js';
import BlogPostCta from '~/components/blog/BlogPostCta.vue';

const { t, locale } = useI18n();
const localeHead = useLocaleHead();
const localePath = useLocalePath();
const route = useRoute();
const { slug } = route.params;
const postPath = normalizeContentPath(route.path); // The content path has no trailing slash, the URL may
const relatedSeed = `${locale.value}-${slug}`; // Same related items for a post on every render

// Fetch single post
const { data: post } = await useAsyncData(`post-${slug}-${locale.value}`, async () => {
	return await queryCollection('blog').path(postPath).first();
});

// Show the error page (with a real 404 status) when the post does not exist
if (!post.value) {
	throw createError({ statusCode: 404, statusMessage: 'Post not found', fatal: true });
}

// Fetch related posts
const { data: relatedPosts } = await useAsyncData(`related-posts-${slug}-${locale.value}`, async () => {
	// Get all posts except current post
	const posts = await queryCollection('blog').select('title', 'description', 'image', 'categoryText', 'categorySlug', 'tags', 'path').where('language', '=', locale.value).where('path', '<>', postPath).all();

	// Rank them by the topics they share with this post (each shared tag counts twice, the same category once), keeping a stable order among equals
	const postTags = new Set(post.value?.tags || []);
	const scoreOf = relatedPost => 2 * (relatedPost.tags || []).filter(tag => postTags.has(tag)).length + (relatedPost.categorySlug === post.value?.categorySlug ? 1 : 0);
	const ranked = sortByStableSeed(posts || [], relatedSeed, relatedPost => relatedPost.path || relatedPost.title).sort((first, second) => scoreOf(second) - scoreOf(first));

	// Return the 4 closest posts
	return ranked.slice(0, 4);
});

// Fetch related categories
const { data: relatedCategories } = await useAsyncData(`related-categories-${slug}-${locale.value}`, async () => {
	// Get all posts excluding current post's category
	const posts = await queryCollection('blog').select('categorySlug', 'categoryText', 'image').where('language', '=', locale.value).where('categorySlug', '<>', post.value?.categorySlug).order('datePublished', 'DESC').all();
	const categories = buildCategoriesFromPosts(posts || []);

	// Return 4 categories in a stable order for this post
	return sortByStableSeed(categories, relatedSeed, category => category.slug || category.name).slice(0, 4);
});

// Define SEO metadata
useSeoMeta(createSEOMetatags({
	title: post.value?.title,
	description: post.value?.description,
	url: route.path,
	image: post.value?.image,
	type: 'article',
	publishedTime: post.value?.datePublished,
	modifiedTime: post.value?.dateModified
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
		title: post.value?.title,
		description: post.value?.description,
		summary: post.value?.summary, // Short answer of the post, for answer engines (not shown on the page)
		url: route.path,
		isBlogPost: true,
		image: post.value?.image,
		tags: post.value?.tags,
		datePublished: post.value?.datePublished,
		dateModified: post.value?.dateModified,
		author: post.value?.author,
		authorUrl: post.value?.authorUrl,
		authorImageUrl: post.value?.authorImageUrl,
		faqs: post.value?.faqs,
		breadcrumbs: [
			{ name: t('seo.home.breadcrumb'), item: localePath('/') },
			{ name: t('seo.blog.breadcrumb'), item: localePath('/blog') },
			{ name: post.value?.title, item: route.path }
		]
	})
});

// Define page metadata
definePageMeta({
	layout: 'landing'
});
</script>

<template>
	<!-- Blog post: header, content, FAQ, author, related posts and categories -->
	<BlogPostPage :post="post"
		:url="`${SITE_URL}${route.path}`"
		:related-posts="relatedPosts"
		:related-categories="relatedCategories">
		<!-- App call to action after the article -->
		<template #after-article>
			<BlogPostCta />
		</template>
	</BlogPostPage>
</template>