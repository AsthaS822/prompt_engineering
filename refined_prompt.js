/**
 * Convert a value to lower camelCase.
 *
 * Behavior:
 * - Accepts strings or numbers; returns an empty string for null/empty/whitespace-only input.
 * - Normalizes Unicode and strips diacritics (e.g. "é" -> "e").
 * - Treats any non-alphanumeric character as a word boundary and collapses multiple separators.
 * - Splits on case transitions to handle existing camelCase/PascalCase inputs (e.g. "XMLHttp" -> "xmlHttp").
 * - Preserves numeric substrings as part of words (e.g. "version2_number" -> "version2Number").
 *
 * @param {string|number|null|undefined} input - Value to convert.
 * @returns {string} The lower camelCase string, or an empty string for null/empty input.
 * @throws {TypeError} If a non-primitive (object/function) is provided.
 *
 * @example
 * toCamelCase('first name') // -> 'firstName'
 * toCamelCase('user_id') // -> 'userId'
 * toCamelCase('SCREEN_NAME') // -> 'screenName'
 * toCamelCase('mobile-number') // -> 'mobileNumber'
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

	// Break camelCase / PascalCase boundaries: 'camelCase' -> 'camel Case'
	s = s.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
	// Split sequences like 'XMLHttp' -> 'XML Http'
	s = s.replace(/([A-Z]+)([A-Z][a-z0-9]+)/g, '$1 $2');

	// Replace any non-alphanumeric sequences with a single space
	s = s.replace(/[^A-Za-z0-9]+/g, ' ').trim();

	if (!s) return '';
	const parts = s.split(/\s+/).filter(Boolean);
	if (parts.length === 0) return '';

	const first = parts[0].toLowerCase();
	const rest = parts
		.slice(1)
		.map(w => {
			const low = w.toLowerCase();
			return low.charAt(0).toUpperCase() + low.slice(1);
		})
		.join('');

	return first + rest;
}

// Export for CommonJS
if (typeof module !== 'undefined' && module.exports) module.exports = toCamelCase;

// CLI examples when run directly
if (typeof require !== 'undefined' && require.main === module) {
	const examples = [
		['first name', 'firstName'],
		['user_id', 'userId'],
		['SCREEN_NAME', 'screenName'],
		['mobile-number', 'mobileNumber'],
		['  multiple--spaces_and.delimiters  ', 'multipleSpacesAndDelimiters'],
		['camelCaseExample', 'camelCaseExample'],
		['XML_http_request', 'xmlHttpRequest'],
		['Accented élève', 'accentedEleve'],
	];

	for (const [input, expected] of examples) {
		try {
			const out = toCamelCase(input);
			console.log(`${String(input)} -> ${out}${expected ? `  (expected: ${expected})` : ''}`);
		} catch (err) {
			console.error(`Error processing ${String(input)}:`, err && err.message ? err.message : err);
		}
	}
}

