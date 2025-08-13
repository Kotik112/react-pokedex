/**
 * Capitalize the first letter of each word in a string.
 * Also handles hyphens as word separators.
 *
 * Example: "pokemon-fire" -> "Pokemon Fire"
 *
 * @param word - The string to capitalize.
 * @returns The capitalized string.
 * @usage capitalizeWords('pokemon-fire')
 */
export function capitalizeWords(word: string) {
    return word
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

/**
 * Capitalize the first letter of a string.
 *
 * Example: "pokemon" -> "Pokemon"
 * @param word
 */
export function captalizeFirstLetter(word: string) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}