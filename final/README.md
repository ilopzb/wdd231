# The Good Plate — WDD231 Final Project

Three primary pages: `index.html`, `library.html`, `eat-well.html`.
Additional pages: `thankyou.html`, `attributions.html`, `siteplan.html`.

## Features
- `fetch()` of local JSON using `async/await`, `try/catch`, and `response.json()`
- 18 dynamic food cards (category, name, calories, protein, fiber, nutrients)
- Search and category filters using `filter`, `map`, and `find`
- Favorites stored in `localStorage`
- Accessible native `<dialog>` showing nutrient details
- HTML form with GET action and results displayed via `URLSearchParams`
- Responsive hamburger navigation with active state; SVG images with fixed intrinsic dimensions, lazy-loaded in card listings
- HTML meta description, author, Open Graph, favicon, and attribution page

## Local testing
Use VS Code Live Server or from the repository root:
`python3 -m http.server 8000`
Then browse `http://localhost:8000/final/`.
Fetching JSON is usually blocked when opening `file://` directly; use a local server.

## Before grading
1. Replace `https://www.youtube.com/` in the footer of **all five content pages** (index, library, eat-well, thankyou, attributions) with your actual **public 3–5-minute demonstration video** URL. Show your face and screen, explain the JSON/fetch/async/try/catch requirements. (Siteplan is a separate document.)
2. Confirm representative numeric estimates and ingredient references. Food data are rounded illustrative values per 100g; dry/raw grains and legumes are not directly comparable to cooked quantities.
3. Validate HTML, accessibility (WAVE), performance (Lighthouse), and contrast after publishing.
4. In your week 1 homepage nav, update the **Final** link to `final/index.html`.
5. Add/commit/push all `final` files; submit your live final project link.

The student should review and understand the code before submitting, as this is an individual course project.

## Photographic page images (December 2026)
- `images/hero-home.webp`: Home, colorful fresh food collage.
- `images/hero-library.webp`: Food Library, rustic ingredient spread.
- `images/hero-eat-well.webp`: Eat Well, grilled chicken and quinoa plate.
These are generated photorealistic images; they are not camera photographs. Optimized WebP format.
The 18 individual Food Library cards still use lightweight SVG illustrations; they have not been replaced with photos.


## Latest design update
- Large, wide photographic hero images for Home, Food Library, and Eat Well.
- Food Library expanded to 24 ingredients with six new photo-based protein cards.
- Existing 18 ingredient illustrations remain as illustrations.
- Before submitting, add your public 3–5 minute video link to every footer, update the Week 1 Final nav link, and test the published pages on mobile and desktop.

Ingredient cards: 24 unique WebP food photographs (including 18 replacements for earlier SVG illustrations). Generated visuals are illustrative; nutritional information is separate.
