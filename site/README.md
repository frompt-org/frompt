# frompt.org

The website for frompt: plain HTML, CSS and a little JavaScript, no build step, no
framework, no analytics, no third-party requests. Fonts are self-hosted.

## Open it

- From disk: open `index.html` in a browser. Every link between pages and every asset path
  is relative, so this works without a server.
- With a server: `python3 -m http.server 8000 --directory site` from the repository root,
  then http://127.0.0.1:8000/.

It is built to be served at the root of `https://frompt.org/`, the canonical address in
every page's `<link rel="canonical">` and social tags. Since 2026-12-12 it is deployed at
`https://frompt.dev/` (see *Deploy*); `frompt.org` does not serve it yet.

## Deploy

The site runs on Cloudflare as an assets-only Worker named `frompt-site`, with `frompt.dev`
as its custom domain. `cloudflare.config.ts` holds those settings, and `.assetsignore` lists
the files in this folder that are not published (this README, the design record, `tools/`).

- `npm ci` installs the `cf` CLI at the version pinned in `package.json`.
- `npx cf deploy . --dry-run` builds the upload without sending anything.
- `npx cf deploy .` publishes. It needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`
  in the environment; neither belongs in this repository.

The host serves `adopt.html` at `/adopt` and answers the `.html` address with a redirect
there (307). Links between pages keep the `.html` form so the site still opens from disk.

## Pages

| File | What it is |
|---|---|
| `index.html` | the homepage: what a frompt is, the adoption line, recorded runs, three doors |
| `adopt.html` | how to adopt a frompt, how adoption is refused, the three contexts |
| `catalog.html` | the catalog as its signed manifest lists it, ordered by name |
| `status.html` | where the project is: the honest count, the stages, the assay's first run |

## Rules the site keeps

These come from the protocol and from `DIRECTORY.md`, and every change must keep them:

- **No consent sentence appears anywhere on the site** (DIRECTORY.md D2; FPA C2, §14, PV1). The
  adoption line is shown by its parts; the sentence is reached only by reading the document.
- **No frompt body is offered as text to paste.** What a pilot types is the adoption line.
- **Nothing is ranked or badged** (D3). The catalog is ordered by name.
- **Every quoted run is verbatim** from a transcript in the protocol repository, and says so.

## Maintenance

- **Catalog snapshot.** `catalog.html` and `assets/catalog.js` are generated from the
  catalog's signed manifest. After the catalog publishes or renews its manifest, run
  `node tools/snapshot-catalog.mjs <path-to-a-catalog-checkout>` from this folder and commit
  the result. The snapshot shows the manifest's serial and `not_after`; the signed
  `index.json` stays the authority.
- **Guilloche plates.** `assets/guilloche-*.svg` are drawn by `node tools/guilloche.mjs`.
- **Fonts.** Sources and licences in `assets/fonts/LICENSES.md`.
- **Design record.** `PRODUCT.md` (what the product is), `DESIGN.md` (the visual system) and
  `.impeccable/` belong to the design tool used to build the site.
