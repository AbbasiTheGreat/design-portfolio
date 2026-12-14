// Combines the generated image + video manifests (from `npm run images` /
// `npm run videos`). import.meta.glob keeps the site building even before a
// manifest has been generated.

const imageManifest = Object.values(
  import.meta.glob('./portfolio.generated.json', { eager: true, import: 'default' }),
)[0] ?? { categories: [], items: [] };

const videoItems =
  Object.values(import.meta.glob('./videos.generated.json', { eager: true, import: 'default' }))[0] ?? [];

export const categories = [
  ...imageManifest.categories,
  ...(videoItems.length ? [{ name: 'Motion Graphics', slug: 'motion-graphics' }] : []),
];

const byCategory = new Map(categories.map((c) => [c.slug, []]));
for (const item of [...imageManifest.items, ...videoItems]) byCategory.get(item.category)?.push(item);

// "All" view interleaves categories so the grid reads as a curated mix.
function interleave(lists) {
  const out = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

export const allItems = interleave([...byCategory.values()]);
export const itemsFor = (slug) => (slug && byCategory.has(slug) ? byCategory.get(slug) : allItems);
export const categoryName = (slug) => categories.find((c) => c.slug === slug)?.name ?? '';
