// Combines the generated image + video manifests (from `npm run images` /
// `npm run videos`). import.meta.glob keeps the site building even before a
// manifest has been generated.

const imageManifest = Object.values(
  import.meta.glob('./portfolio.generated.json', { eager: true, import: 'default' }),
)[0] ?? { categories: [], items: [] };

const videoItems =
  Object.values(import.meta.glob('./videos.generated.json', { eager: true, import: 'default' }))[0] ?? [];

// Categories hidden from the portfolio tabs (by slug).
// To restore a category, remove its slug from this set.
const HIDDEN_CATEGORIES = new Set([
  'illustrated-maps',
]);

// Illustrated Maps always comes first (and is the default tab); the rest keep
// their manifest order.
const FIRST = 'illustrated-maps';
export const categories = [
  ...imageManifest.categories,
  ...(videoItems.length ? [{ name: 'Motion Graphics', slug: 'motion-graphics' }] : []),
]
  .filter((c) => !HIDDEN_CATEGORIES.has(c.slug))
  .sort((a, b) => (b.slug === FIRST) - (a.slug === FIRST));

export const defaultCategory = categories[0]?.slug ?? '';

// Pieces kept in the image files but not shown on the site (by item id).
const HIDDEN = new Set([
  'unicef-form',         // birth-registration application form
  'book-design-1d',      // Gujranwala 3D book
  'book-design-islamabad-fb', // Islamabad flat book
  'book-design-book-4b', // Citypedia Islamabad (teal)
  'book-design-book-4c', // Citypedia Lahore (green)
  'book-design-lahore-fb', // Lahore flat book
  'book-design-7y',      // removed by client
]);

const byCategory = new Map(categories.map((c) => [c.slug, []]));
for (const item of [...imageManifest.items, ...videoItems]) {
  if (!HIDDEN.has(item.id)) byCategory.get(item.category)?.push(item);
}

export const isCategory = (slug) => byCategory.has(slug);
export const itemsFor = (slug) => byCategory.get(slug) ?? [];
export const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name ?? '';
