<script setup lang="ts">
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../ui/breadcrumb';

// Props (term: the name of the term on its page, left out on the index)
const props = defineProps<{
	term?: string;
}>();

const { t } = useI18n();

// Full trail of the page (the last item is the current page)
const trail = computed(() => [
	{ label: t('uiVintage.common.home'), to: '/' },
	{ label: t('uiVintage.glossary.title'), to: '/glossary' },
	...(props.term ? [{ label: props.term, to: undefined }] : [])
]);
</script>

<template>
	<!-- Breadcrumbs of a glossary page (the paths are localized) -->
	<Breadcrumb class="mb-8 md:mb-12">
		<BreadcrumbList>
			<template v-for="(item, index) in trail" :key="item.label">
				<BreadcrumbSeparator v-if="index > 0" />
				<BreadcrumbItem>
					<BreadcrumbLink v-if="item.to && index < trail.length - 1" as-child>
						<NuxtLinkLocale :to="item.to">
							{{ item.label }}
						</NuxtLinkLocale>
					</BreadcrumbLink>
					<BreadcrumbPage v-else>
						{{ item.label }}
					</BreadcrumbPage>
				</BreadcrumbItem>
			</template>
		</BreadcrumbList>
	</Breadcrumb>
</template>