# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**Vamos Floripa** (vamosfloripa.com): a bilingual static site for choosing a beach, a neighborhood or a secret in Florianópolis. Portuguese first, English under `/en/`. Hosted on GitHub Pages: a push to `main` goes live in about a minute. No packages, no framework, no build needed to view it (pages also open straight from disk).

The idea (redesign of 2026-12-24): **the wind picks the beach.** One 3D island, three moods.

- **Praias** (day): each beach is an umbrella, open when hills shelter it from the wind and folded when it is exposed. Live wind, the next days, or pull the kite ("pandorga") to try another wind.
- **Onde ficar** (dusk): 18 lit houses, one per neighborhood. Prices are rough guides and are labeled so.
- **Segredos** (full moon): 27 lights. A witch picks one (Florianópolis is the "Ilha da Magia"). Opened ones are remembered, so nothing repeats until all are seen.

## Commands

- **After any change to texts, data, CSS or JS:** `node tools/gerar.js`. It rewrites the 72 HTML pages and `sitemap.xml` (a page keeps its old date there if its content didn't change). Never edit the HTML by hand. It also renews the version numbers that make browsers fetch changed files.
- **After moving a beach or changing the relief:** `node tools/abrigo.js`, then `gerar.js`. **After changing a beach name or the map look:** `node tools/cartoes.js` (link previews in `images/praias/`). Both need Google Chrome.
- **View:** open `index.html`, or `python3 -m http.server 8000`. Add `?sem3d` to see the version without 3D.
- **Link previews** (`images/og-*.jpg`, 1200x630) and the still pictures for browsers without 3D (`images/ilha-*.webp`) are screenshots of the site itself. Retake them if the look changes.

## Beach pages

`praias/<id>.html` and `en/beaches/<id>.html`, 32 each, written by `tools/praia.js` (template) with `css/praia.css` and `js/praia.js`. They exist so a search like "Praia Mole" has a page to land on; before, every beach lived inside the home page.

- The umbrella seen from above has stripes where hills block a 25 km/h wind and arrows where it gets in. It comes from `js/abrigo.js`, the same wind model as the island run once for every 5 degrees (checked: both agree). The rule itself is in `js/tempo.js`, shared by both.
- All pages crop the same `images/mapa.svg`. 1 unit = 10 m.
- The page works without JavaScript or without the wind service: it shows which winds the hills block.
- In the list on the home page the links go to these pages, but a click opens the island panel instead, which has its own link to the page.
- "Se o nordeste apertar, tente..." picks the two nearest beaches that hills protect from that wind, skipping long trails, boats and the places people don't swim.
- The dog line is left out for lagoons, villages, Ilha do Campeche and Novo Campeche, where the rule wasn't confirmed.

## Search (checked 2026-12-24, before the beach pages)

- Search Console, last 3 months: 2 clicks, 72 impressions, 4 pages indexed. Analytics, last 30 days: 9 users, about 1 second each, probably bots.
- Google had last read the sitemap on 2026-01-07. Resubmitted 2026-12-24: read the same day, 8 pages.
- Requesting indexing has a daily limit shared by all the sites in the account. It was used up that day, so no page was requested yet.

## Files

- `js/textos.js`: all interface copy, `pt` and `en`. Always change both.
- `js/beaches.js` (32), `js/neighborhoods.js` (18), `js/gems.js` (27): the data, each text as `{ en, pt }`. `js/lugares.js` holds the map position of beaches and neighborhoods; secrets carry their own `coords`. A new entry needs both.
- `js/vento.js`: shelter. For each beach it walks 4.2 km upwind over the real terrain and scores the steepest hill and the share of land. An estimate, not a local's word: gusts, rain and currents are not in it, and the page says so.
- `js/tempo.js`: live wind and the shelter rule, shared by the island and the beach pages.
- `js/ilha.js`: the 3D island in raw WebGL2 (sea, terrain, umbrellas, houses, lights, kite, witch, camera). Colors per mood are at the top. Returns null without WebGL2, and the page then uses the still picture.
- `js/app.js`: everything around it (live wind, questions, details panel, list, addresses, events).
- `js/partes.js`: small drawings and list rows shared by the browser and the generator.
- `js/mapa.js`: the baked map. Made by `tools/mapa.py`; steps are in that file.
- `css/site.css`: colors per mood come from `data-modo` on `<html>`.

## Behavior worth knowing

- Every item has its own link: `?praia=`, `?bairro=`, `?segredo=` plus the id. Renaming an id breaks shared links.
- `find-your-beach.html` is the beach page with the questions open.
- Questions filter, they don't score: each answer shows how many places are left, and answers with none are disabled. Results are ordered by shelter first, then fit. Family results only include beaches with `family: true` (so never Galheta). Ribeirão da Ilha never comes up as a place to stay, on purpose: it is a day trip.
- `SEM_BANHO` in `app.js` keeps three oyster and lagoon spots out of "calm sea", because people don't really swim there.
- If the weather service fails, the page says so and shows a northeast wind.
- Water temperature was left out on purpose: the model jumped from 25 to 29°C within days.
- Sources: wind and waves from Open-Meteo (CC BY 4.0, free for **non-commercial** use, so ads or paid links would need their paid plan), map from OpenStreetMap (ODbL), terrain from AWS Terrain Tiles. The credits in the footer are required.
- Analytics: GA `G-YWZ0Z7G7F4`, with events for the questions, opened items, wind changes and sharing.

## Copy

- Informal Brazilian Portuguese ("pra", "você"), like a friend who lives there. No em dashes, no decorative emoji, no brochure words.
- Run the `humanizer` skill on new copy in both languages. Watch for verbless list openers ("Wide streets, big houses, calm sea"), "No car? Stay..." questions and "it's X, not Y".
- No invented facts. Beaches, prices and secrets were fact-checked on 2026-12-24; anything without support was removed. Prices, opening hours, dog rules and Blue Flags change every season.
- `beach.md`, `stay.md` and `hiddengems.md` are the old research notes. They contain mistakes that the JS data fixes. Don't copy from them.

## Open loops

- Not yet tried on a real phone (tested in Chrome and WebKit, 320 to 1920px).
- A local should look over the shelter results and the neighborhood prices.
- Neighborhoods could get their own pages too, like the beaches.
- After publishing new pages: resubmit the sitemap in Search Console and request indexing for the main ones (about 10 a day).
- The design before 2026-12-24 (and its images) is in git at commit `6ccf027`.
