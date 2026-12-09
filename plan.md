# Lumina UI: plan

React component library for a French (FR) B2C real estate web app (rent and buy, seeker side only), built from the Figma design system:
https://www.figma.com/design/Ee7RJUbUMxityBpccg6tSo

GitHub: https://github.com/ClaireLDN/DS-lumina (private)

## Decisions
- Stack: React + TypeScript + Vite + Tailwind CSS v4 + Storybook. No shadcn/ui for now (assumption; revisit for select, dialog, date picker).
- Light mode only. Dark mode deferred.
- Fonts: DM Serif Display (headlines, Regular 400 only, self-hosted in src/assets/fonts), Manrope (body, labels). Prices use Manrope Bold (type-price, type-price-lg).
- Icons: Material Symbols Outlined (36 icons used in Figma).
- Tokens: Figma variables exported to `tokens/tokens.json`; `npm run tokens` builds `src/styles/tokens.css` (CSS variables with the Figma web names, e.g. `--color-bg-primary`).
- Breakpoints 390 / 768 / 1440 (4 / 8 / 12 columns). Responsive tokens switch with media queries (mobile first).
- WCAG 2.2 AA. Focus ring always visible (4px border/focus + 2px page-colour gap).
- Package name: lumina-ui. Content language: French.

## Checkpoints (one git commit each)
1. Tokens: scaffold, tokens.json, tokens.css, Storybook, foundations stories
2. Controls (15): Button, Icon button, Link, Text field, Textarea, Select, Select option, Dropdown menu, Search bar, Checkbox, Radio, Toggle, Range slider, Chip, Badge
3. Navigation and feedback (14): Segmented control, Header, Bottom bar, Footer, Tabs, Breadcrumb, Pagination, Modal, Bottom sheet, Alert, Toast, Spinner, Skeleton, Empty state
4. Real estate (16): Property card, Photo gallery, Price block, Key facts, DPE label, GES label, Energy badge, Map pin, Map card, Filter panel, Contact form, Date picker, Saved search, Avatar (+ Day cell, Tab item helpers)

## Status
- Checkpoint 1 (tokens): done
- Checkpoint 2 (controls): done, 15 components + Spinner helper; not yet compared visually with Figma (no browser on the build machine)

## Known gaps
- DPE and GES colours not verified against the official charter
- Logo and photos are placeholders; legal wording needs client confirmation
- Library not yet published in Figma, so Code Connect mappings are not done
- Push to GitHub is done by Claire (no GitHub login on this machine)

- Checkpoint 3 (navigation and feedback) built: Segmented control, Tabs, Breadcrumb, Pagination, Alert, Toast, Skeleton, Empty state, Spinner story, Header, Bottom bar, Footer, Modal, Bottom sheet. Typecheck and build-storybook pass; not yet compared visually with Figma.

- Checkpoint 4 (real estate) built: Property card, Photo gallery, Price block, Key facts, DPE/GES label, Energy badge, Map pin, Map card, Filter panel, Contact form, Date picker + Day cell, Saved search, Avatar. Stories "Exemples/Pages": Compte desktop/mobile (from Figma), Resultats desktop/mobile and Fiche annonce (composed from components, layout approximated, not compared with Figma).
- Known gaps: visuals not compared with Figma (no browser here); DPE/GES colours unverified vs official charter; map is not implemented (pins/cards only); Code Connect needs a published Figma library.
