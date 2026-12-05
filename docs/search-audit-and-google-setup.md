# Warisan Vault Numismatic search audit

5 December 2026 · Malaysia · Bahasa Melayu and English

## Findings and priorities

| Priority | Live finding | Action |
|---|---|---|
| 1 | The same Malay homepage returned HTTP 200 and a self-referencing canonical on three hostnames. | The bare domain and original workers.dev public URLs now redirect permanently to the matching www.warisanvault.com page. The Worker continues to serve its private integrations. |
| 2 | The catalogue currently serves demonstration inventory. Its sample category and item pages carry noindex. | The owner should publish verified stock with actual photos, denomination, series or year, grade, price in MYR and availability. The existing sitemap adds the public product URLs when the catalogue switches to real inventory. |
| 3 | Searchers asking how to judge an old-money price had no dedicated page. | Published a bilingual price-comparison guide linked from the homepage and blog. It distinguishes asking prices from realised sales and gives a dated auction example. The first-series article now names 1967 in its heading and answers the question in its introduction. |
| 4 | The mobile entrance image was the largest contentful paint. Several megabytes of 3D resources competed with the first page load. | Preloaded the appropriate entrance image, lazy-loaded collection and timeline images, and moved automatic Three.js startup after page load. A visitor can still start the scene by interacting with it. |
| 5 | The existing site already serves its article text, FAQ and bilingual navigation as HTML. | Added article images and breadcrumbs to the structured data. The new guide carries source links alongside its answers. Google describes the same crawlability, content quality and indexing principles for its AI search features. [Google Search Central](https://developers.google.com/search/docs/appearance/ai-features) |

## Measured homepage performance

Three fresh Edge sessions per release on the live Malay homepage, 390 × 844 CSS pixels, device pixel ratio 2, 60 ms latency and 10 Mbps download. Values below are medians. The museum entrance image was the largest contentful paint in all six runs.

| Metric | Before | After |
|---|---:|---:|
| Largest contentful paint | 1.75 s | 0.59 s |
| Browser load event | 7.60 s | 2.12 s |
| Data transferred by the load event | 7.98 MB | 2.34 MB |
| Requests completed by the load event | 54 | 24 |
| Cumulative layout shift during the test | 0 | 0 |

The interactive museum continues loading after the initial page load. These measurements describe one controlled first visit. Search Console and real-user reporting are needed to measure search performance and visitor experience over time.

## Competitor keyword map

These are editorial priorities derived from observed competitor content and the site's collection. Search Console impressions and clicks will supply first-party demand data.

| Destination | Target queries | Evidence and how to use it |
|---|---|---|
| Malay and English homepages | duit lama Malaysia, syiling lama Malaysia, Malaysian banknotes and old coins | Atvell describes a Malaysian shop for historical banknotes and collectible coins. Use product nouns customers recognise. Only make physical location claims that apply to this business. [Atvell Numismatic](https://atvell.com/numismatic/) |
| Price comparison guide | harga duit lama Malaysia, cara semak harga wang lama, Malaysian banknote prices | Trigometric auction results distinguish denomination, issue, grade and sale outcome. Explain which of these facts makes a comparable sale relevant. [PMG’s Trigometric auction report](https://www.pmgnotes.com/news/article/7305/PMG-Notes-Realize-Strong-Results-at-Trigometric-Auction/) |
| First-series guide | wang kertas Malaysia siri pertama 1967, first-series Malaysian banknotes 1967 | Beli Duit Lama distinguishes Malaysian series and separate issuing authorities. The BNM Museum identifies the first series and its date. [Beli Duit Lama](https://beliduitlama.com/) · [BNM Museum first-series exhibit](https://museum.bnm.gov.my/bnm60th/360vr/files/1stEra/FIRST_SERIES_BANKNOTES.pdf) |
| Grading guide and verified products | gred wang kertas, banknote grading Malaysia, denomination + series + grade | Buyers can compare notes by condition. Include “PMG” and a numeric grade on a listing only when the actual specimen supports the claim. [PMG grading scale](https://www.pmgnotes.com/paper-money-grading/grading-scale/) |
| History or matching stock | wang kertas Malaya dan British Borneo, Straits Settlements banknotes | Beli Duit Lama has separate sections for these issuers and buys from the public. Use these terms on genuine educational material or matching stock. “Jual duit lama” often signals someone seeking a buyer, so it is a lower priority for this storefront. [Beli Duit Lama](https://beliduitlama.com/) |

## Set up Google Search Console

1. Sign in with the business Google account. Choose **Add property → Domain**, enter `warisanvault.com` and copy Google's full TXT verification value. [Search Console](https://search.google.com/search-console) · [Ownership verification](https://support.google.com/webmasters/answer/9008080)
2. In Cloudflare select **warisanvault.com → DNS → Records → Add record**. Choose **TXT**, enter `@` as the name, paste the verification value as content, and leave TTL on Auto. Save, return to Search Console and select **Verify**. Retain the TXT record. [Cloudflare DNS records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/)
3. Open **Sitemaps** and submit `https://www.warisanvault.com/sitemap.xml`. Check for **Success** and review the page indexing report. [Sitemaps report](https://support.google.com/webmasters/answer/7451001)
4. In **URL inspection**, inspect `https://www.warisanvault.com/ms` and `https://www.warisanvault.com/ms/blog/harga-duit-lama-malaysia`. Run **Test live URL**, then **Request indexing** once for each. Google controls crawl timing and inclusion. [Google recrawl guidance](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

## Set up Google Analytics 4

1. In Analytics use **Admin → Create → Property** under the business account. Name it **Warisan Vault Numismatic**, select the Malaysian reporting time zone (UTC+8) and **MYR**. Under **Data streams**, add a **Web** stream for `https://www.warisanvault.com`. Copy its `G-…` measurement ID. Reuse the existing web stream if the business already has one for this site. [Google Analytics setup](https://support.google.com/analytics/answer/9304153)
2. For this Cloudflare site, use **Zaraz → Tag setup → Add new tool → Google Analytics 4**. Enter the measurement ID and configure the pageview action for public Malay and English pages. Use one installation method so pageviews are counted once. Configure the analytics consent purpose and notice for your visitors before publishing. [Zaraz setup](https://developers.cloudflare.com/zaraz/get-started/) · [Zaraz consent settings](https://developers.cloudflare.com/zaraz/consent-management/)
3. After publishing the tool, open the public homepage and a guide in a fresh browser session, allow analytics where prompted and check **GA4 → Reports → Realtime**. Verify one pageview per navigation.
4. To measure buying intent, configure a Zaraz **Click listener** for `a[href*="/beli/"]` on public pages. Send a GA4 event named `whatsapp_enquiry_click` and mark it as a **key event**. Test once with the live catalogue and keep test traffic separate. The event records a click to begin an enquiry. Confirm completed orders separately. [Zaraz trigger rules](https://developers.cloudflare.com/zaraz/reference/triggers/)
5. In **GA4 → Admin → Product links → Search Console links**, select the verified Search Console domain and the matching web stream. This requires Analytics Editor access and verified Search Console ownership. [Link the two accounts](https://support.google.com/analytics/answer/10737381)

## First measurement after launch

In Search Console, filter **Performance → Search results** to Malaysia. Review the Malay and English guides separately, filter out queries containing the brand, and compare the last 28 days with the preceding period once sufficient data exists. Prioritise pages already receiving relevant impressions. In GA4, review organic landing pages alongside enquiry clicks. Record completed orders from WhatsApp separately. Use Search Console's Core Web Vitals report once field data becomes available.
