# Third-party notices

Launch Kit Lite's own code is under the MIT License (see `LICENSE`). It ships or builds with the open-source parts below, each under its own license.

## Fonts (shipped in the built site)

Loaded with `next/font/google` and self-hosted: the font files are downloaded at build time and served from your own domain.

| Font | Use | License | Source |
|---|---|---|---|
| Geist | Body text | SIL Open Font License 1.1 | https://github.com/vercel/geist-font |
| Bricolage Grotesque | Headings | SIL Open Font License 1.1 | https://github.com/ateliertriay/bricolage |

The OFL allows commercial use, embedding in websites and bundling with software. It does not allow selling the fonts on their own. Full text: https://openfontlicense.org/open-font-license-official-text/

## Icons

Lucide icons (`lucide-react`), ISC License, https://lucide.dev/license. Parts of Lucide are derived from Feather (MIT).

## UI components

`src/components/ui/accordion.tsx` was generated with the shadcn/ui CLI (MIT, https://github.com/shadcn-ui/ui) on top of Base UI (MIT, https://github.com/mui/base-ui).

## Direct dependencies

| Package | Version | License | Used for |
|---|---|---|---|
| `@base-ui/react` | 1.9.0 | MIT | Accordion primitive (via the shadcn/ui component) |
| `cn` | 0.5.2 | MIT | Class-name merging |
| `lucide-react` | 1.87.0 | ISC | Icons |
| `next` | 16.5.0 | MIT | Framework, static export, fonts |
| `react` | 19.3.1 | MIT | UI library |
| `react-dom` | 19.3.1 | MIT | UI library |
| `tw-animate-css` | 1.4.0 | MIT | Accordion animation |
| `@tailwindcss/turbopack` (dev) | 4.3.3 | MIT | Tailwind CSS build plugin |
| `@types/node` (dev) | 20.19.43 | MIT | Type definitions |
| `@types/react` (dev) | 19.3.3 | MIT | Type definitions |
| `@types/react-dom` (dev) | 19.3.0 | MIT | Type definitions |
| `eslint` (dev) | 10.16.0 | MIT | Linting |
| `eslint-config-next` (dev) | 16.5.0 | MIT | Lint rules |
| `serve` (dev) | 14.2.8 | MIT | Local preview of the built site (pnpm start) |
| `shadcn` (dev) | 4.24.0 | MIT | Base stylesheet (shadcn/tailwind.css) |
| `tailwindcss` (dev) | 4.3.3 | MIT | CSS framework |
| `typescript` (dev) | 5.9.3 | Apache-2.0 | Type checking |

Dev dependencies are build tools only; they are not part of the built site in `out/`.

## All production packages (including transitive)

Generated with `pnpm licenses list --prod`. Most of these run only at build time; the built site in `out/` contains the compiled output of React, Next.js, Base UI, lucide-react and the small helpers above. `sharp` and its `libvips` binary (LGPL-3.0-or-later) are optional Next.js image-optimization dependencies that this static export does not use or ship.

| Package | Version | License |
|---|---|---|
| `@babel/code-frame` | 7.29.17 | MIT |
| `@babel/compat-data` | 7.29.17 | MIT |
| `@babel/core` | 7.29.17 | MIT |
| `@babel/generator` | 7.29.17 | MIT |
| `@babel/helper-compilation-targets` | 7.29.17 | MIT |
| `@babel/helper-globals` | 7.29.17 | MIT |
| `@babel/helper-module-imports` | 7.29.17 | MIT |
| `@babel/helper-module-transforms` | 7.29.17 | MIT |
| `@babel/helper-string-parser` | 7.29.17 | MIT |
| `@babel/helper-validator-identifier` | 7.29.17 | MIT |
| `@babel/helper-validator-option` | 7.29.17 | MIT |
| `@babel/helpers` | 7.29.17 | MIT |
| `@babel/parser` | 7.29.17 | MIT |
| `@babel/runtime` | 8.1.5 | MIT |
| `@babel/template` | 7.29.17 | MIT |
| `@babel/traverse` | 7.29.17 | MIT |
| `@babel/types` | 7.29.17 | MIT |
| `@base-ui/react` | 1.9.0 | MIT |
| `@base-ui/utils` | 0.5.0 | MIT |
| `@floating-ui/core` | 1.8.0 | MIT |
| `@floating-ui/dom` | 1.8.0 | MIT |
| `@floating-ui/react-dom` | 2.1.9 | MIT |
| `@floating-ui/utils` | 0.2.12 | MIT |
| `@img/colour` | 1.1.0 | MIT |
| `@img/sharp-darwin-arm64` | 0.35.6 | Apache-2.0 |
| `@img/sharp-libvips-darwin-arm64` | 1.3.5 | LGPL-3.0-or-later |
| `@jridgewell/gen-mapping` | 0.3.13 | MIT |
| `@jridgewell/remapping` | 2.3.5 | MIT |
| `@jridgewell/resolve-uri` | 3.1.3 | MIT |
| `@jridgewell/sourcemap-codec` | 1.6.0 | MIT |
| `@jridgewell/trace-mapping` | 0.3.31 | MIT |
| `@next/env` | 16.5.0 | MIT |
| `@next/safe-image-optimization` | 0.0.5 | MIT |
| `@next/safe-image-optimization-darwin-arm64` | 0.0.5 | MIT |
| `@next/swc-darwin-arm64` | 16.5.0 | MIT |
| `@swc/helpers` | 0.5.24 | Apache-2.0 |
| `baseline-browser-mapping` | 2.11.42 | Apache-2.0 |
| `browserslist` | 4.29.6 | MIT |
| `caniuse-lite` | 1.0.30001829 | CC-BY-4.0 |
| `client-only` | 0.0.1 | MIT |
| `cn` | 0.5.2 | MIT |
| `convert-source-map` | 2.0.0 | MIT |
| `debug` | 4.4.3 | MIT |
| `detect-libc` | 2.1.2 | Apache-2.0 |
| `electron-to-chromium` | 1.5.501 | ISC |
| `escalade` | 3.2.0 | MIT |
| `gensync` | 1.0.0-beta.2 | MIT |
| `has-flag` | 4.0.0 | MIT |
| `js-tokens` | 4.0.0 | MIT |
| `jsesc` | 3.1.0 | MIT |
| `json5` | 2.2.3 | MIT |
| `lru-cache` | 5.1.1 | ISC |
| `lucide-react` | 1.87.0 | ISC |
| `ms` | 2.1.3 | MIT |
| `nanoid` | 3.3.20 | MIT |
| `next` | 16.5.0 | MIT |
| `node-releases` | 2.0.67 | MIT |
| `picocolors` | 1.1.1 | ISC |
| `postcss` | 8.5.23 | MIT |
| `react` | 19.3.1 | MIT |
| `react-dom` | 19.3.1 | MIT |
| `reselect` | 5.3.0 | MIT |
| `scheduler` | 0.28.0 | MIT |
| `semver` | 6.3.2 | ISC |
| `semver` | 7.8.6 | ISC |
| `sharp` | 0.35.6 | Apache-2.0 |
| `source-map-js` | 1.3.0 | BSD-3-Clause |
| `styled-jsx` | 5.1.6 | MIT |
| `supports-color` | 7.2.0 | MIT |
| `tw-animate-css` | 1.4.0 | MIT |
| `update-browserslist-db` | 1.4.0 | MIT |
| `use-sync-external-store` | 1.7.0 | MIT |
| `yallist` | 3.1.1 | ISC |
