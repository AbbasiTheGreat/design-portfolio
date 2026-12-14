# Design Vision — website

Vite + React + Tailwind. Headings use Chloe (`public/fonts`), body text uses Poppins.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content
All text lives in `src/content/site.js`: hero slides, featured work, about, services, team, testimonials, contact details and socials.

- **Hero banner / featured work** use placeholder art from `public/images/dummy/`. Replace those files, or point `heroSlides[].image` / `featured[].image` at real images.
- **Testimonials** are placeholders. Replace them with real client feedback.
- **Contact form**: set `contact.formEndpoint` to a Formspree URL to receive submissions. Until then, the form opens the visitor's email app.

## Regenerating portfolio media
Portfolio images and videos are generated from the raw files in `Portfolio references`:

```bash
npm run images   # WebP images + src/content/portfolio.generated.json, team photos, logos
npm run videos   # 720p MP4 + posters + src/content/videos.generated.json
node scripts/make-dummies.mjs   # placeholder artwork
```

To change category names or their order, edit `CATEGORIES` in `scripts/optimize-images.mjs`.
