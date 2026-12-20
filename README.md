# BRISTLE — multi-page storefront

Live Demo: https://barber-shop-bristle.vercel.app
LinkedIn Post: https://lnkd.in/p/dqMkNAJH

This project is a refactor of the supplied `Barber Shop-Bristle.html`. It preserves the original warm-stone design, product catalogue, local photos, menu animation, contact details and demo shopping flow. It is not a barber appointment system.

## Project structure

```text
BRISTLE-Project/
├── css/
│   └── style.css       # Original styles, with local image URLs
├── images/             # Original embedded hero and product photographs
├── js/
│   ├── products.js    # Product records, photo paths and categories
│   └── main.js        # Menu, search, filters, sorting, cart and checkout
├── index.html         # Full original homepage
├── services.html      # Collections, product catalogue and featured product
├── barbers.html       # Brand story and grooming routine guides
├── booking.html       # Existing demo checkout and order confirmation
├── contact.html       # Contact information
├── product.html       # Individual product details (slug query parameter)
└── README.md
```

## Run locally

Extract the entire ZIP into one folder. From that folder, start a local web server:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/index.html` in a browser. Alternatively, use VS Code Live Server. The local HTTP server is recommended because browser storage for directly opened `file://` pages can be isolated or unavailable, preventing cart sharing across pages.

## Functionality

- The homepage retains all original sections, while navigation links lead to the separate pages.
- Category links use `services.html?category=skin` (also hair, beard, body, fragrance, tools).
- Product links use `product.html?slug=90-proof-matte-pomade` and other catalogue slugs.
- The shopping cart uses localStorage on the same origin. Checkout supports the original BRISTLE15 promo and shipping rules.
- Checkout and newsletter are front-end demonstrations only. No real payment, order or email subscription is submitted.
- `services.html`, `barbers.html`, and `booking.html` follow the requested naming convention. They contain the existing storefront content rather than invented salon services, staff or appointments.
- All originally embedded raster images are extracted locally without changing their bytes. Original Google Fonts and legacy external image URLs remain referenced; network access is required for those resources if used.

## Editing

Edit page HTML for static content, `css/style.css` for appearance, `js/products.js` for catalogue records and image paths, and `js/main.js` for interactive behavior. Shared header/footer markup appears in each HTML page, so update each copy when changing site-wide navigation or contact information.
