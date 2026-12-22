<script setup>
import { useI18n } from 'vue-i18n';
import { normalizeContentPath } from '@brumaombra/ui-vintage/blog';
import { GlossaryTermPage } from '@brumaombra/ui-vintage/glossary';
import { createSEOMetatags, createPageSchema } from '~/composables/useUtils.js';

const { t, locale } = useI18n();
const localeHead = useLocaleHead();
const localePath = useLocalePath();
const route = useRoute();
const { slug } = route.params;
const termPath = normalizeContentPath(route.path); // The content path has no trailing slash, the URL may

// Fetch the term, with its related terms and posts
const { data: page } = await useAsyncData(`glossary-term-${slug}-${locale.value}`, async () => {
	const entry = await queryCollection('glossary').path(termPath).first();
	if (!entry) return null;

	// Get the related terms and posts of the language (listed by slug in the frontmatter)
	const [relatedTerms, posts] = await Promise.all([
		queryCollection('glossary').select('path', 'term').where('path', 'IN', entry.relatedTerms.map(relatedSlug => localePath(`/glossary/${relatedSlug}`))).all(),
		queryCollection('blog').select('path', 'title', 'description', 'image', 'categoryText').where('path', 'IN', entry.relatedPosts.map(relatedSlug => localePath(`/blog/${relatedSlug}`))).all()
	]);

	// Return the term and what goes around it
	return { entry, relatedTerms, posts };
});

// Show the error page (with a real 404 status) when the term does not exist
if (!page.value) {
	throw createError({ statusCode: 404, statusMessage: 'Term not found', fatal: true });
}

// Define SEO metadata
useSeoMeta(createSEOMetatags({
	title: `${page.value.entry.term} - ${t('demo.title')}`,
	description: page.value.entry.definition,
	url: route.path
}));

// Define head metadata
useHead({
	// Hreflang attributes for different languages
	link: [...(localeHead.value.link || [])],

	// JSON-LD schema for the page
	...createPageSchema({
		title: page.value.entry.term,
		description: page.value.entry.definition,
		url: route.path,
		breadcrumbs: [
			{ name: t('seo.home.breadcrumb'), item: localePath('/') },
			{ name: t('seo.glossary.breadcrumb'), item: localePath('/glossary') },
			{ name: page.value.entry.term, item: route.path }
		]
	})
});

// Define page metadata
definePageMeta({
	layout: 'landing'
});
</script>

<template>
	<!-- Page of a term: definition, explanation, example, posts, related terms and sources -->
	<GlossaryTermPage :entry="page.entry" :related-terms="page.relatedTerms" :posts="page.posts" />
</template>