/** "4a. When we issue your activation key" -> "4a-when-we-issue-your-activation-key". */
export function slugify(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
