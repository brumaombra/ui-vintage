<script setup>
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import DashboardSquare01Icon from '@hugeicons/core-free-icons/DashboardSquare01Icon';
import GithubIcon from '@hugeicons/core-free-icons/GithubIcon';
import { HugeiconsIcon } from '@hugeicons/vue';
import { Button } from '@brumaombra/ui-vintage/button';
import { LandingContent, LandingFooter, LandingNavbar, LandingShell } from '@brumaombra/ui-vintage/landing';
import { LanguageSelector } from '@brumaombra/ui-vintage/language-selector';
import { ThemeSelector } from '@brumaombra/ui-vintage/theme-selector';

const { t, locale, locales, setLocale } = useI18n();
const route = useRoute();

// Show reading progress on individual blog posts only
const showBlogProgress = computed(() => /^.*\/blog\/(?!(?:categories|tags)(?:\/|$))[^/]+\/?$/.test(route.path));

// Available language codes for the selector
const languageOptions = computed(() => {
	return locales.value.map(language => language.code);
});

// Footer links (the library section ties the blog back to the component docs)
const footerSections = computed(() => [{
	id: 'blog',
	title: t('navigation.breadcrumbs.blog'),
	links: [{
		id: 'blog',
		label: t('blog.allPosts'),
		to: '/blog'
	}, {
		id: 'categories',
		label: t('navigation.breadcrumbs.categories'),
		to: '/blog/categories'
	}, {
		id: 'tags',
		label: t('navigation.breadcrumbs.tags'),
		to: '/blog/tags'
	}, {
		id: 'glossary',
		label: t('navigation.breadcrumbs.glossary'),
		to: '/glossary'
	}]
}, {
	id: 'library',
	title: t('navigation.library'),
	links: [{
		id: 'overview',
		label: t('navigation.overview'),
		to: '/'
	}, {
		id: 'components',
		label: t('navigation.components'),
		to: '/components/actions'
	}, {
		id: 'foundations',
		label: t('navigation.foundations'),
		to: '/foundations'
	}, {
		id: 'github',
		label: 'GitHub',
		to: 'https://github.com/brumaombra/ui-vintage',
		newTab: true
	}]
}]);

// Social profiles under the footer description
const footerSocialLinks = [{
	id: 'github',
	label: 'GitHub',
	href: 'https://github.com/brumaombra/ui-vintage',
	icon: GithubIcon
}];

// Apply a selected language
const handleSelectLanguage = async language => {
	await setLocale(language);
};
</script>

<template>
	<LandingShell>
		<!-- Navbar -->
		<template #navbar>
			<LandingNavbar :show-progress="showBlogProgress">
				<!-- Brand (same mark as the component docs) -->
				<template #left>
					<NuxtLinkLocale to="/blog" class="group/brand flex items-center gap-3 rounded outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45">
						<span class="flex size-9 items-center justify-center rounded bg-primary text-sm font-semibold text-primary-foreground">
							UV
						</span>
						<span class="flex flex-col leading-tight">
							<span class="text-sm font-semibold tracking-tight">UI Vintage</span>
							<span class="text-[11px] text-muted-foreground">{{ t('navigation.breadcrumbs.blog') }}</span>
						</span>
					</NuxtLinkLocale>
				</template>

				<!-- Right side -->
				<template #right>
					<!-- Back to the component docs -->
					<Button to="/" variant="secondary" size="sm" class="hidden sm:inline-flex">
						<HugeiconsIcon :icon="DashboardSquare01Icon" />
						{{ t('navigation.components') }}
					</Button>

					<!-- Language selector -->
					<LanguageSelector :model-value="locale" :languages="languageOptions" @select="handleSelectLanguage" />

					<!-- Theme selector -->
					<ThemeSelector />
				</template>
			</LandingNavbar>
		</template>

		<!-- Main content -->
		<template #content>
			<LandingContent>
				<slot />
			</LandingContent>
		</template>

		<!-- Footer -->
		<template #footer>
			<LandingFooter app-name="UI Vintage"
				app-logo="/logo.svg"
				app-logo-dark="/logo-dark.svg"
				app-link-to="/blog"
				:app-description="t('blog.footerDescription')"
				:sections="footerSections"
				:social-links="footerSocialLinks"
				author-name="Bruma"
				author-link="https://brumaombra.com" />
		</template>
	</LandingShell>
</template>