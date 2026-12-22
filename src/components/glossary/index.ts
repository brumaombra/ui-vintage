// Complete glossary pages (the app fetches the content and sets the SEO, these render the page)
export { default as GlossaryIndexPage } from './GlossaryIndexPage.vue';
export { default as GlossaryTermPage } from './GlossaryTermPage.vue';

// Section of the facts card of a term page, for the slots of the app
export { default as GlossaryFactSection } from './GlossaryFactSection.vue';

// Helpers of the index: the search and the A-Z groups
export { buildGlossaryLetters, filterGlossaryTerms, groupTermsByLetter, normalizeSearchText, readTermLetter } from './glossaryPageUtils';
export type { GlossaryLetterGroup, GlossaryTermData } from './glossaryPageUtils';