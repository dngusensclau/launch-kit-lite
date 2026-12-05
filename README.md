# Launch Kit Lite

A free, one-page landing page template for AI products, built with Next.js and exported as plain static HTML. **Marketing site only: no auth, no payments, no database.**

It ships a hero, features, pricing, FAQ, a waitlist form and a footer, plus a small privacy page, a 404 page, sitemap and robots.txt. It comes with 3 color themes with coded backgrounds, and each works in light and dark mode. The product in the copy (Mergewren) is fictional; replace it with yours.

MIT licensed: use it for anything, including client work.

## Launch Kit Pro

**[See the full demo →](https://launch-kit-demo.pages.dev)**

Pro is the complete kit: **Pro $39, one-time.** It isn't out yet; leave your email with the notify form on the demo page to hear when it launches.

What Pro adds on top of Lite:

- 20 themes with 8 coded textures, a theme picker and `?theme=` links (or lock it to one)
- Bento feature grid and a product preview with tabs under the hero
- Monthly/yearly pricing toggle with per-plan checkout links
- Waitlist that confirms in place (with a no-JavaScript fallback)
- A `/changelog` page plus a changelog preview on the home page
- A generated Open Graph image in your theme colors with your logo
- Optional hero background videos per theme
- Terms and fuller privacy page templates, logo strip, testimonials and "how it works" sections
- Optional cookie-free analytics, a commercial license and updates

## Requirements

- Node.js 22.18 or newer
- pnpm (the version is pinned in `package.json`; `corepack enable` sets it up)

## Install, run, build

```sh
pnpm install
pnpm dev            # http://localhost:3000 while you edit
pnpm build          # static site in out/
pnpm start          # serves out/ at http://localhost:3000
pnpm check:themes   # WCAG contrast report for the 3 themes, light and dark
pnpm lint
pnpm typecheck
```

The first `pnpm build` needs an internet connection: `next/font` downloads the fonts at build time and then serves them from your own domain. Visitors never load anything from Google.

`pnpm build` also checks color contrast. If a theme misses WCAG AA anywhere on the page, the build fails and says which theme, mode and color pair.

## Change the copy

All text and settings live in **`src/content/site.ts`**: product name, tagline, description, production URL, company, contact email, header links, hero, features, pricing plans, FAQ and the 404 text. Set `site.url` to your real domain before you build, so canonical links and the sitemap are right.

## Change the theme

Set `theme` in `src/content/site.ts` to one of:

| Theme | Look | Background |
|---|---|---|
| `orbit` (default) | Deep indigo to soft periwinkle | Horizon: glowing sun and a perspective grid |
| `cinder` | Ember red to warm peach | Liquid: slow rotating color swirl |
| `matcha` | Forest green to pale leaf | Waves: layered moving waves |

Light or dark follows the visitor's system setting, and the moon/sun button in the header switches it (the choice is remembered).

Each theme is defined in `src/lib/themes.ts` by four gradient colors, a background type and one brand color (`primary`, plus `primaryDark` for dark mode if it should differ). From those, the code works out every text, button, border and card color for light and dark mode, adjusting lightness until each pair passes WCAG AA. To make your own theme, edit one of the three entries and run `pnpm check:themes`.

The favicon (`src/app/icon.svg`) is a static file in Orbit's button color; change its `fill` if you switch themes.

## Waitlist

The form is plain HTML that posts to an external form service (Formspree, Tally, Buttondown, Google Forms and so on):

```ts
waitlist: {
  formAction: "https://formspree.io/f/your-id",
  emailField: "email", // the field name your service expects
  ...
}
```

While `formAction` is empty, the form is disabled and says it's a demo, so it never collects emails by accident. A hidden `_gotcha` field catches simple bots (Formspree drops those submissions; other services just ignore the extra field).

## Hosting

`out/` is plain static files: Cloudflare Pages, Netlify, GitHub Pages, any S3-style bucket, or Vercel.

- **Vercel Hobby (free) is for non-commercial use only.** A product's marketing site needs Vercel Pro or another host. Cloudflare Pages and Netlify free plans allow commercial sites (check their current terms).
- Cloudflare Pages: `pnpm build`, then `npx wrangler pages deploy out --project-name <name>`.
- Sub-folder hosting (for example a GitHub Pages project site at `user.github.io/repo-name`): build with `BASE_PATH=/repo-name pnpm build`.

## What's inside

- Next.js 16 (App Router, `output: "export"`), React 19, Tailwind CSS 4, a shadcn/ui accordion on Base UI, lucide icons
- Skip link, landmarks, one `h1` per page, labelled form field, visible focus rings, 44px touch targets
- Below 1024px the header links move into a menu (native popover: Esc or an outside click closes it)
- Dark mode is applied before first paint, so nothing flashes
- No third-party scripts and no cookies

## License

MIT, see [`LICENSE`](LICENSE). Fonts and packages keep their own licenses, listed in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
