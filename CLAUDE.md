# Mona Academy

Turkish encyclopedia PWA: interlinked informative articles, grouped into topics (portals). Visual theme copied from `../Sanem/madame-fran-ais-main` (tricolore, Paris plaques). First topic: Fransız İhtilali.

## Run
No build, no dependencies. `python -m http.server 8000` then http://localhost:8000 (service worker needs http; the app itself also works from `file://`). No test suite or linter.

## Structure
- `index.html` shell; script order: `util → wiki → content/* → pages → app`.
- `js/wiki.js` registry (`WIKI.add`, `addTopic`, `addEvents`), markup renderer, link graph (backlinks, red links), search, reading state (`mona_*` localStorage keys).
- `js/content/topics.js` topics: `path` (reading route in story order) and `facts` (“Biliyor muydunuz?”).
- `js/content/<topic>-*.js` articles; `<topic>-kronoloji.js` timeline events.
- `js/pages.js` views; `js/app.js` router (`#/makale/:id`, `#/konu/:id`, `#/kronoloji/:topic`, `#/dizin`, `#/ara?q=`, `#/kitaplik`, `#/rastgele`), hover previews, reading progress, theme, PWA.

## Article format
`{ id, title, cat: genel|olay|kisi|kavram|belge|yer, topic, sub, aka: [search aliases], info: [[label, value]], lead, quote: [text, source], sections: [[heading, body]], see: [ids] }`
Text markup: `[[id]]` / `[[id|label]]` links (unknown ids render as red “not yet written” links, listed in Dizin), `**bold**`, `*italic*`; blocks split by blank lines; `### ` subheading, `- ` list, `> ` quote.

## Rules
- UI and content in Turkish; ids are ASCII kebab-case and never change (reading state references them).
- Link generously between articles; check facts and dates.
- New file: add to `index.html` and `APP_SHELL` in `sw.js`. Any shipped change: bump `CACHE_NAME` in `sw.js`.
