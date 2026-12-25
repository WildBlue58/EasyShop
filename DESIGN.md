# EasyShop UI/UX Redesign — Market Street

## Product intent

EasyShop is a multi-device commerce app. The authentication screen should feel
like entering a trustworthy curated market, not a generic SaaS login. A new
visitor should understand the store's value, find the form immediately, and
have a no-friction demo path.

## Reference direction

- **Commerce storefront structure:** [Vercel Commerce](https://vercel.com/templates/next.js/nextjs-commerce)
  — editorial product storytelling paired with one direct transactional action.
- **Checkout clarity and trust cues:** [Shopify Polaris](https://polaris.shopify.com/)
  — persistent field labels, explicit states, and restrained confirmation copy.
- **Campaign-level composition:** [Tailark](https://tailark.com) and
  [Aura](https://www.aura.build/browse/components) — confident serif display
  type, asymmetric split hero, and limited accent color.

The hero photo is an Unsplash store-payment scene used as supporting product
context, not a copied template asset.

## Visual language

- **Atmosphere:** a warm paper-and-ink neighborhood market with one vermilion
  accent.
- **Palette:** paper `#FFF9EF`, cream `#F1E8DA`, ink `#17231D`, orange
  `#E96B3D`, amber `#F5B24D`, rule `#D7CDBD`.
- **Typography:** serif Chinese display headlines over a compact sans UI face;
  monospace only for the demo credential.
- **Shape:** 12–16px form panels, 999px category chips, one photographed scene,
  no glassmorphism or gradient text.
- **Focus:** visible 3px orange outline with offset; fields also use border and
  ring changes so state is not color-only.

## Layout

- Desktop: 1180px split shell, 1.12fr brand scene / 0.88fr form.
- Tablet and mobile: single column, compact brand scene, two stacked fields,
  primary login, secondary register, demo fill shortcut.
- Inputs use persistent visible labels and `autocomplete` values.

## Market Street across the shopping flow

The same warm paper-and-ink system continues beyond authentication:

- Home, goods, cart, order, profile and register pages share the paper
  `#FFF9EF` / cream `#F1E8DA` canvas, ink `#17231D` headings, and a single
  vermilion `#E96B3D` action color.
- Product cards use emoji artwork on warm gradients instead of remote images,
  so the demo renders completely offline.
- Every core page exposes one clear next action: empty cart → browse goods,
  empty search → clear filter, empty orders → browse goods.
- Order status uses text plus semantic pills (pending, shipped, completed,
  cancelled), never color alone.

## Anti-patterns

- Full-screen purple/blue gradients, emoji input icons, oversized rpx-stretched
  desktop controls, floating labels as the only label, hidden focus rings, and
  multiple primary actions.
