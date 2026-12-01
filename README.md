# JM PRIME — Digital Innovation Studio Website

A static, frontend-only website built with HTML5, CSS3 and Vanilla JavaScript. No backend, no database, no build step. Deploy directly to Vercel.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
npx serve .
# or
python3 -m http.server 8000
```

## Deploy to Vercel

1. Push the folder to a Git repository, or drag it into the Vercel dashboard.
2. Framework preset: **Other**. Build command: none. Output directory: `.` (root).
3. Deploy.

## Editing content

Almost everything is driven by `assets/js/data.js`:

| What | Where |
| --- | --- |
| Brand name, tagline, description, email, copyright year | `SITE` |
| Contact form endpoint | `SITE.formEndpoint` |
| Social links | `SITE.social` |
| Top marquee text | `SITE.marquee` |
| Navigation | `NAV` |
| Products (title, category, image, price, featured, published, URL) | `PRODUCTS` |
| Projects (name, category, image, optional URL) | `PROJECTS` |
| Services | `SERVICES` |

### Adding a product

Add an object to `PRODUCTS` in `assets/js/data.js`:

```js
{
  id: "009",
  title: "New Product Name",
  slug: "new-product",
  description: "One short sentence.",
  category: "Courses",            // reuse a category to group it
  image: "assets/images/products/new-product.webp",
  imageAlt: "Description of the image",
  price: "৳499",                  // optional, use "" to hide
  badge: "New",                   // optional
  featured: false,                // true = shows on the homepage
  published: true,                // false = hidden everywhere
  url: "https://example.com/new-product"  // external destination
}
```

No HTML changes are needed. Cards, filters and search update automatically.

### Images

Place images in the folders under `assets/images/`:

- `products/` for product thumbnails (recommended 4:3, e.g. 800×600, WebP)
- `projects/` for project covers (recommended 16:10, e.g. 960×600)
- `branding/` for logo and Open Graph images
- `services/` for any service imagery

If an image is missing, the card shows a branded placeholder with the item's initials instead of a broken image.

### Before going live

- Replace `SITE.formEndpoint` with your Formspree (or compatible) endpoint. Until then the form shows a setup notice.
- Replace the placeholder product and project URLs with real destinations.
- Replace `og:image` in each HTML file's `<head>` with your absolute domain URL.
- Replace the `#privacy` and `#terms` footer links with real pages.
- Replace the placeholder email and social URLs in `data.js`.

## File structure

```
digital-studio/
├── index.html
├── products.html
├── projects.html
├── about.html
├── contact.html
├── assets/
│   ├── css/style.css        Design system (CSS custom properties) and layout
│   ├── js/data.js           All content: site info, products, projects, services, nav
│   ├── js/products.js       Product cards, category filter, search, empty state
│   ├── js/main.js           Header, footer, marquee, mobile nav, reveal, pages, contact form
│   ├── images/              branding/, products/, projects/, services/
│   └── icons/favicon.svg
└── README.md
```

## Design system

The palette is limited to five tokens in `assets/css/style.css`:

| Token | Hex | Use |
| --- | --- | --- |
| `--color-bg` | `#1a0216` | Page background |
| `--color-surface` | `#6c3668` | Cards, highlighted containers |
| `--color-accent` | `#89d316` | Primary buttons, active states, highlights |
| `--color-muted` | `#535353` | Borders, dividers, muted elements |
| `--color-text` | `#fcfcfc` | Text and headings |

Typography uses Poppins for headings and body, with Space Grotesk as an accent face. Font sizes scale with `clamp()`.

## Accessibility and performance

- Semantic landmarks, skip link, labelled form fields, visible focus states
- `prefers-reduced-motion` disables animation and reveal effects
- Lazy-loaded images with width and height attributes to prevent layout shift
- No JavaScript libraries; the only external requests are Google Fonts
