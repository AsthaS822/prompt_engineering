/**
 * Convert a value to lower camelCase.
 *
 * Handles spaces, underscores, hyphens, mixed/uppercase text, multiple separators,
 * and edge cases like empty or invalid inputs.
 *
 * @param {string|number|null|undefined} input - Value to convert.
 * @returns {string} camelCase string or empty string for null/empty input.
 * @throws {TypeError} if input is an object or function.
 *
 * Examples:
 *   toCamelCase('first name') -> 'firstName'
 *   toCamelCase('user_id') -> 'userId'
 *   toCamelCase('SCREEN_NAME') -> 'screenName'
 *   toCamelCase('mobile-number') -> 'mobileNumber'
 */
function toCamelCase(input) {
	if (input == null) return '';
	const t = typeof input;
	if (t === 'object' || t === 'function') {
		throw new TypeError('toCamelCase expects a string or number, got ' + (input === null ? 'null' : t));
	}

	const str = String(input).trim();
	if (!str) return '';

	// Normalize and remove diacritics
	let s = str.normalize('NFKD').replace(/\p{Diacritic}/gu, '');

	// Split camelCase and PascalCase boundaries
	s = s.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
	s = s.replace(/([A-Z]+)([A-Z][a-z0-9]+)/g, '$1 $2');

	// Replace non-alphanumerics with spaces, collapse multiples
	s = s.replace(/[^A-Za-z0-9]+/g, ' ').trim();

	if (!s) return '';
	const parts = s.split(/\s+/).filter(Boolean);
	if (parts.length === 0) return '';

	const first = parts[0].toLowerCase();
	const rest = parts.slice(1).map(w => {
		const low = w.toLowerCase();
		return low.charAt(0).toUpperCase() + low.slice(1);
	}).join('');

	return first + rest;
}

if (typeof module !== 'undefined' && module.exports) module.exports = toCamelCase;

if (typeof require !== 'undefined' && require.main === module) {
	const examples = [
		'first name',
		'user_id',
		'SCREEN_NAME',
		'mobile-number',
		'  multiple--spaces_and.delimiters  ',
		'camelCaseExample',
		'XML_http_request',
		'Accented élève'
	];
	for (const ex of examples) console.log(ex + ' -> ' + toCamelCase(ex));
}

