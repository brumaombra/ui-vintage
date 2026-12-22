import { describe, expect, it } from 'vitest';
import { buildGlossaryLetters, filterGlossaryTerms, groupTermsByLetter, normalizeSearchText, readTermLetter } from '../../../src/components/glossary/glossaryPageUtils.ts';

// Build a term of the glossary
const buildTerm = (term, options = {}) => ({ path: `/glossary/${term}`, term, definition: `What ${term} means.`, ...options });

// The search of the glossary index
describe('filterGlossaryTerms', () => {
	const terms = [
		buildTerm('Volatilità', { definition: 'Quanto si muove un prezzo.' }),
		buildTerm('ETF', { definition: 'Un fondo quotato.', aliases: ['exchange-traded fund'] })
	];

	// Readers type without accents and in any case
	it('finds a term by its name, ignoring accents and case', () => {
		expect(filterGlossaryTerms({ terms, query: ' VOLATILITA ' }).map(term => term.term)).toEqual(['Volatilità']);
	});

	// The other names and the definition count too
	it('finds a term by its other names and its definition', () => {
		expect(filterGlossaryTerms({ terms, query: 'exchange' }).map(term => term.term)).toEqual(['ETF']);
		expect(filterGlossaryTerms({ terms, query: 'prezzo' }).map(term => term.term)).toEqual(['Volatilità']);
	});

	// An empty search lists the whole glossary
	it('returns every term without a search', () => {
		expect(filterGlossaryTerms({ terms, query: '  ' })).toEqual(terms);
	});
});

// The A-Z groups of the glossary index
describe('groupTermsByLetter', () => {
	// An accented or lowercase term goes under its plain letter, in alphabetical order
	it('groups the terms under their letter, in alphabetical order', () => {
		const groups = groupTermsByLetter({ terms: ['Équité', 'mDNS', 'ETF', 'MCP'].map(term => buildTerm(term)), locale: 'fr' });
		expect(groups.map(group => [group.letter, group.terms.map(term => term.term)])).toEqual([['E', ['Équité', 'ETF']], ['M', ['MCP', 'mDNS']]]);
	});

	// Terms that start with a digit used to get a group per digit ("5" for "50/30/20 rule"), which no letter of the navigation reached
	it('puts the terms that start with a digit in one group, before the letters', () => {
		const groups = groupTermsByLetter({ terms: ['Bond', '50/30/20 rule', '4% rule'].map(term => buildTerm(term)), locale: 'en' });
		expect(groups.map(group => [group.letter, group.terms.length])).toEqual([['0-9', 2], ['B', 1]]);
	});

	// The letter and the text of the search are read the same way
	it('reads the letter without its accent', () => {
		expect([readTermLetter('Ökonomie'), readTermLetter('3D printing'), readTermLetter('')]).toEqual(['O', '0-9', '']);
		expect(normalizeSearchText(null)).toBe('');
	});
});

// The letters of the A-Z navigation
describe('buildGlossaryLetters', () => {
	// The usual glossary: only the alphabet
	it('lists A to Z', () => {
		const letters = buildGlossaryLetters([buildTerm('ETF')]);
		expect([letters.length, letters[0], letters.at(-1)]).toEqual([26, 'A', 'Z']);
	});

	// Every group can be reached from the navigation, in any alphabet
	it('adds the digits before and the letters of other alphabets after', () => {
		const letters = buildGlossaryLetters([buildTerm('50/30/20 rule'), buildTerm('Акция'), buildTerm('Bond')]);
		expect([letters.length, letters[0], letters.at(-1)]).toEqual([28, '0-9', 'А']);
	});
});