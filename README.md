# Warisan Vault Numismatic

A bilingual Malaysian collectibles storefront for Cloudflare Workers. The Worker renders Malay and English pages, reads inventory through a private Google Sheet adapter and confirms the selected SKU before directing a buyer to WhatsApp. The repository includes the museum artwork and web assets.

## Run locally

Use Node 24 LTS and run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:8788/ms. This Node preview uses labelled sample inventory. For the Cloudflare runtime and Durable Object use `npm run dev:worker`. Use `npm run check` for the inventory and purchase tests.

The homepage and main navigation link directly to the walkable Three.js hall at `/ms/galeri/3d` and `/en/galeri/3d`. The preview serves its textures and JavaScript locally. After editing the scene or controls in `museum/`, run `npm run build:museum` and refresh the browser. Set `PORT` to choose a different loopback port.

The hall uses metres. The optional **Coin diameter (mm)** product field sets the diameter of the in-case mesh. If measurements are missing, the museum uses a nominal denomination size for Malaysian sen or a 24 mm estimate for unidentified coins. The seeded display sizes use the [BNM coin specifications](https://www.bnm.gov.my/web/bnm-coins/frequently-asked-questions-faqs-). The popup's 3D viewer magnifies the specimen independently of the case. An original reverse photograph supplies the reverse face when available.

## Install on Cloudflare

In Workers & Pages choose **Import a repository** and select this repository. Use the repository root, the default npm dependency install, no build command and deploy command **npx wrangler deploy**. The checked-in Wrangler configuration binds static assets and creates one SQLite-backed Durable Object. Alternatively run `npx wrangler login` followed by `npm run deploy`. Configure a custom domain in Worker settings when ready. The site opens in Malay at /ms and switches to the equivalent English page at /en. All public page URLs are extensionless.

## Product administration

Open `/admin` to sign in. The editor supports both product languages, price, stock quantity, availability, SKU, condition, grading details, publication and front/back images. Switch visibility off and save to remove the product from the public site. Set stock to **Sold** to keep a visible item in the sold archive. Images can be uploaded as JPEG, PNG or WebP up to 5 MiB each, or supplied as an HTTPS URL.

Without a sheet connection, the Cloudflare Durable Object stores catalogue changes and uploaded images. The initial catalogue contains demonstration records. Publish a new real product or clear **Demonstration item** on a verified record before saving it as published. The storefront then switches to real inventory and keeps the other demonstrations in the editor. Product changes made in another editing session must be reloaded before saving. Open storefront pages poll for changes every 12 seconds.

The administrator username is `warisannumus`. Set the Worker secret `ADMIN_VERIFIER` to a random hex salt, a period, and the lowercase hex PBKDF2-HMAC-SHA256 digest of the password (UTF-8 salt string, 100,000 iterations, 32 output bytes). Rotating this secret also invalidates existing sessions. Set `WHATSAPP_NUMBER` to the international number in digits. Use Wrangler secrets and exclude local `.dev.vars` from source control.

## Connect the private inventory

1. Import `inventory/Products.csv` into a private Google Sheet and name the tab **Products**. Keep its header names. Each physical item or sellable variant gets its own immutable SKU. Upload the owner's real images to a public HTTPS image host or add them to `public/media`. Put the front image URL in **image** and the reverse in **back**. Keep customer details in a separate private file.
2. Open **Extensions → Apps Script** and paste `inventory/Code.gs`. In Script Properties add **SHEET_ID**, **WORKER_ORIGIN** (the Worker HTTPS origin) and **SHEET_SECRET** (a long random secret). Deploy as a Web app executing as the sheet owner. Select **Anyone** as the execution audience so the Worker can call it. The adapter requires a signed request. Storefront reads return published inventory fields. The separate signed admin actions read drafts and save edits back to the Products tab. Redeploy the Apps Script web app after upgrading an older adapter. Connecting a sheet switches the catalogue source to that sheet; migrate any Worker-managed products into it first. Keep the spreadsheet sharing setting private. Use the deployment URL ending in /exec.
3. Set Worker secrets **SHEET_ENDPOINT** (the /exec URL), **SHEET_SECRET** (same secret) and **WHATSAPP_NUMBER** (international digits). Use the Cloudflare secrets UI or `npx wrangler secret put NAME` for each. Set optional **SITE_ORIGIN** to the HTTPS canonical domain. Avoid committing any of the values.
4. Run **installInventoryTriggers** once in Apps Script and grant the sheet owner's requested access. Edit a real row with **publication=PUBLISHED**, a valid image, price and quantity. The front photo should show the precise variant and condition. **DRAFT** and **ARCHIVED** stay out of the public catalogue. **AVAILABLE**, **RESERVED** and **SOLD** control buying. Sample inventory is shown only while the adapter is unconfigured.
5. Verify a price edit and a sale on an already-open page. The edit trigger prompts a signed refresh. Open pages check for a changed revision every 12 seconds. A one-minute cron refresh reconciles changes from scripts or missed triggers. The Worker serialises concurrent source reads in its Durable Object and atomically replaces the published catalogue. After three minutes without source verification, availability becomes unknown. Each purchase requires a successful fresh read. Price changes request confirmation, sold items stop the redirect and opening WhatsApp leaves stock untouched.

Cold Apps Script execution, service quotas and network latency affect timing. Validate the complete flow with your accounts and phone before taking orders. Customer enquiries are completed in WhatsApp. Preview enquiries identify the item as a catalogue example and open the configured WhatsApp number. The marketplace is the fallback when a number is unavailable. Connect production inventory and review business policy wording before launch. Site assets use compressed WebP and a system serif font stack headed by Georgia. Responsive type, mobile stacking and content changes produce intentional differences from the desktop artwork.

## Content and discovery

The Blog includes collector guides and links to the original WordPress articles and vlog. Keep the original archive available during migration. The bilingual articles include source-linked infographics and an inline player for the WNH vlog. The history page links five dated milestones. The old gallery landing URL redirects to the walkable museum. The decorative entrance uses restrained motion and honours reduced motion preferences. See [search strategy](docs/search.md) and [image provenance](docs/assets.md).

The public sitemap is at /sitemap.xml. Register it with Search Console after the domain is connected. Product pages for sample stock are excluded from indexing.

### Connect www.warisanvault.com

The existing `warisan-numis` Worker owns the production catalogue and bindings. Attach the new hostname to this same Worker. After registering `warisanvault.com` and activating its DNS zone in Cloudflare, add `{"pattern":"www.warisanvault.com","custom_domain":true}` to the Wrangler `routes` array and keep `workers_dev` enabled for existing integrations. Deploy and check HTTPS on the new hostname. Then set `SITE_ORIGIN=https://www.warisanvault.com`. The storefront will use that origin in its canonical URLs, sitemap, structured data and WhatsApp item links, and redirect old public page links to the corresponding new addresses. Before activation, public metadata follows the working hostname.

