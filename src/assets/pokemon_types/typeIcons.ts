const modules = import.meta.glob<string>('./*.svg', {
    eager: true,
    import: 'default',
}) as Record<string, string>;

/**
 * Map of type names to their corresponding icon URLs.
 * For example, 'bug' maps to './bug.svg'.
 *
 * @type {Record<string, string>}
 * @example
 * const iconUrl = TYPE_ICON_MAP['bug'];
 */
export const TYPE_ICON_MAP: Record<string, string> = {};

for (const path in modules) {
    const url = modules[path]!;
    const file = path.split('/').pop();   // e.g. 'bug.svg'
    if (!file) continue;
    const key = file.slice(0, -4).toLowerCase(); // 'bug'
    TYPE_ICON_MAP[key] = url;
}