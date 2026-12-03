# Warisan Numis

A bilingual Malaysian collectibles storefront for Cloudflare Workers. The Worker renders Malay and English pages, reads inventory through a private Google Sheet adapter and confirms the selected SKU before directing a buyer to WhatsApp. The repository includes the museum artwork and web assets.

## Run locally

Use Node 24 LTS and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:8788/ms. This Node preview uses labelled sample inventory. For the Cloudflare runtime and Durable Object use `npm run dev:worker`. Use `npm run check` for the inventory and purchase tests.

## Install on Cloudflare

In Workers & Pages choose **Import a repository** and select this repository. Use the repository root, the default npm dependency install, no build command and deploy command **npx wrangler deploy**. The checked-in Wrangler configuration binds static assets and creates one SQLite-backed Durable Object. Alternatively run `npx wrangler login` followed by `npm run deploy`. Configure a custom domain in Worker settings when ready. The site opens in Malay at /ms and switches to the equivalent English page at /en. All public page URLs are extensionless.

## Connect the private inventory

1. Import `inventory/Products.csv` into a private Google Sheet and name the tab **Products**. Keep its header names. Each physical item or sellable variant gets its own immutable SKU. Upload the owner's real images to a public HTTPS image host or add them to `public/media`. Put the front image URL in **image** and the reverse in **back**. Keep customer details in a separate private file.
2. Open **Extensions → Apps Script** and paste `inventory/Code.gs`. In Script Properties add **SHEET_ID**, **WORKER_ORIGIN** (the Worker HTTPS origin) and **SHEET_SECRET** (a long random secret). Deploy as a Web app executing as the sheet owner. Select **Anyone** as the execution audience so the Worker can call it. The adapter itself requires a signed request and returns only allowlisted published inventory fields. Keep the spreadsheet sharing setting private. Use the deployment URL ending in /exec.
3. Set Worker secrets **SHEET_ENDPOINT** (the /exec URL), **SHEET_SECRET** (same secret) and **WHATSAPP_NUMBER** (international digits). Use the Cloudflare secrets UI or `npx wrangler secret put NAME` for each. Set optional **SITE_ORIGIN** to the HTTPS canonical domain. Avoid committing any of the values.
4. Run **installInventoryTriggers** once in Apps Script and grant the sheet owner's requested access. Edit a real row with **publication=PUBLISHED**, a valid image, price and quantity. The front photo should show the precise variant and condition. **DRAFT** and **ARCHIVED** stay out of the public catalogue. **AVAILABLE**, **RESERVED** and **SOLD** control buying. Sample inventory is shown only while the adapter is unconfigured.
5. Verify a price edit and a sale on an already-open page. The edit trigger prompts a signed refresh. Open pages check for a changed revision every 12 seconds. A one-minute cron refresh reconciles changes from scripts or missed triggers. The Worker serialises concurrent source reads in its Durable Object and atomically replaces the published catalogue. After three minutes without source verification, availability becomes unknown. Each purchase requires a successful fresh read. Price changes request confirmation, sold items stop the redirect and opening WhatsApp leaves stock untouched.

Cold Apps Script execution, service quotas and network latency affect timing. Validate the complete flow with your accounts and phone before taking orders. Customer enquiries are completed in WhatsApp. The demo links to the owner’s existing marketplace. Connect production inventory and review business policy wording before launch. Site assets use compressed WebP and a system serif font stack headed by Georgia. Responsive type, mobile stacking and content changes produce intentional differences from the desktop artwork.

## Content and discovery

The Blog includes collector guides and links to the original WordPress articles and vlog. Keep the original archive available during migration. The history page links five exhibition eras. The gallery provides navigable rooms and an optional tour. The decorative entrance uses restrained motion and honours reduced motion preferences. See [search strategy](docs/search.md) and [image provenance](docs/assets.md).

The public sitemap is at /sitemap.xml. Register it with Search Console after the domain is connected. Product pages for sample stock are excluded from indexing.

