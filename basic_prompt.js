/**
 * Prompt: Implement `toCamelCase(input)`
 *
 * Write a JavaScript function named `toCamelCase(input)` that converts any
 * input value to lower camelCase (first word lowercase, subsequent words capitalized).
 * Requirements:
 * - Accept strings or numbers; return an empty string for null/empty/whitespace-only input.
 * - Normalize Unicode and remove diacritics (e.g., "é" -> "e").
 * - Treat any non-alphanumeric character (spaces, underscores, hyphens, punctuation)
 *   as a word boundary and collapse multiple separators.
 * - Split on case transitions to handle existing camelCase/PascalCase inputs.
 * - Preserve numbers as part of words.
 * - Deterministic, pure string transformation (no I/O).
 *
 * Examples:
 *   first name        -> firstName
 *   user_id           -> userId
 *   SCREEN_NAME       -> screenName
 *   mobile-number     -> mobileNumber
 *
 * Provide a clean, production-ready implementation and a few short examples.
 */

const camelCasePrompt = `Implement toCamelCase(input) as described above.`;

module.exports = { camelCasePrompt };

