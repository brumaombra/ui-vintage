// Term listed in the glossary index (a Nuxt Content glossary collection entry)
export interface GlossaryTermData {
	path: string;
	term: string;
	definition: string;
	aliases?: string[];
}

// Terms listed under the same letter
export interface GlossaryLetterGroup<Term extends GlossaryTermData = GlossaryTermData> {
	letter: string;
	terms: Term[];
}

// Letters of the A-Z navigation, and the group of the terms that start with a digit ("50/30/20 rule")
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const DIGITS_GROUP = '0-9';

// Everything that isn't a letter, a digit or a space
const PUNCTUATION_PATTERN = /[^\p{L}\p{N}\s]+/gu;

// Simplify a text for the search: lower case, without accents, with straight apostrophes, as phones type the curly ones ("Volatilità" -> "volatilita")
export const normalizeSearchText = (text: unknown) => String(text || '').normalize('NFD').replace(/\p{M}/gu, '').replace(/[‘’]/g, '\'').replace(/\s+/g, ' ').toLowerCase().trim();

// Check whether a name has the words of a search: as written, or with only its letters and digits, however the reader spaces them ("tie breaker" finds "Tiebreaker", "sp 500" finds "S&P 500")
const isInName = ({ name, searchText }: { name: string; searchText: string }) => {
	const nameText = normalizeSearchText(name);
	return nameText.includes(searchText) || nameText.replace(PUNCTUATION_PATTERN, '').replace(/ /g, '').includes(searchText.replace(/ /g, ''));
};

// Check whether a definition has the words of a search: as written, without its punctuation, or with a space in its place ("wifi" and "wi fi" find "Wi-Fi"; the spaces between its words count, or "ota" would find "to take")
const isInDefinition = ({ definition, searchText }: { definition: string; searchText: string }) => {
	const definitionText = normalizeSearchText(definition);
	return [definitionText, definitionText.replace(PUNCTUATION_PATTERN, ''), definitionText.replace(PUNCTUATION_PATTERN, ' ')].some(text => text.includes(searchText));
};

// Read the letter a term is listed under (without its accent, "0-9" for a digit)
export const readTermLetter = (term: string) => {
	const [firstCharacter = ''] = normalizeSearchText(term);
	return /\p{N}/u.test(firstCharacter) ? DIGITS_GROUP : firstCharacter.toUpperCase();
};

// Find the terms that match a search, by name, other names or definition (every term without a search)
export const filterGlossaryTerms = <Term extends GlossaryTermData>({ terms, query }: { terms: Term[]; query: string }) => {
	const searchText = normalizeSearchText(query);
	if (!searchText) return terms;
	return terms.filter(term => [term.term, ...(term.aliases || [])].some(name => isInName({ name, searchText })) || isInDefinition({ definition: term.definition, searchText }));
};

// Group the terms by their letter, in alphabetical order for the language (the digits come first)
export const groupTermsByLetter = <Term extends GlossaryTermData>({ terms, locale }: { terms: Term[]; locale: string }): GlossaryLetterGroup<Term>[] => {
	const sortedTerms = [...terms].sort((first, second) => first.term.localeCompare(second.term, locale, { sensitivity: 'base' }));
	const groups = new Map<string, Term[]>();

	// Put each term under its letter
	for (const term of sortedTerms) {
		const letter = readTermLetter(term.term);
		groups.set(letter, [...(groups.get(letter) || []), term]);
	}

	// Return the groups, in the order of the letters
	return [...groups.entries()].map(([letter, letterTerms]) => ({ letter, terms: letterTerms }));
};

// List the letters of the navigation: A to Z, with the digits before them and the letters of other alphabets after them when some terms start with one (so every group can be reached)
export const buildGlossaryLetters = (terms: GlossaryTermData[]) => {
	const usedLetters = groupTermsByLetter({ terms, locale: 'en' }).map(group => group.letter);
	const otherLetters = usedLetters.filter(letter => letter !== DIGITS_GROUP && !ALPHABET.includes(letter));
	return [...(usedLetters.includes(DIGITS_GROUP) ? [DIGITS_GROUP] : []), ...ALPHABET, ...otherLetters];
};