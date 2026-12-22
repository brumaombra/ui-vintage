<script setup>
import { useI18n } from 'vue-i18n';
import { GlossaryIndexPage } from '@brumaombra/ui-vintage/glossary';
import { createSEOMetatags, createPageSchema } from '~/composables/useUtils.js';

const { t, locale } = useI18n();
const localeHead = useLocaleHead();
const localePath = useLocalePath();
const route = useRoute();

// Fetch the terms of the language
const { data: terms } = await useAsyncData(`glossary-${locale.value}`, async () => {
	return await queryCollection('glossary').select('path', 'term', 'definition', 'aliases').where('language', '=', locale.value).all();
});

// Define SEO metadata
useSeoMeta(createSEOMetatags({
	title: t('seo.glossary.title'),
	description: t('seo.glossary.description'),
	url: route.path
}));

// Define head metadata
useHead({
	// Hreflang attributes for different languages
	link: [...(localeHead.value.link || [])],

	// JSON-LD schema for the page
	...createPageSchema({
		title: t('seo.glossary.title'),
		description: t('seo.glossary.description'),
		url: route.path,
		breadcrumbs: [
			{ name: t('seo.home.breadcrumb'), item: localePath('/') },
			{ name: t('seo.glossary.breadcrumb'), item: localePath('/glossary') }
		]
	})
});

// Define page metadata
definePageMeta({
	layout: 'landing'
});
</script>

<template>
	<!-- Glossary index: search, letters and terms -->
	<GlossaryIndexPage :title="t('glossary.title')"
		:intro="t('glossary.intro')"
		:search-placeholder="t('glossary.searchPlaceholder')"
		:terms="terms || []" />
</template>