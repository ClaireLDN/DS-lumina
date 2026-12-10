# Lumina Design System

Lumina is the design system behind **MONIMMO**, a real-estate website.
It gives the product a clean, minimal look and a consistent set of
reusable components.

![Lumina design system overview: colours, typography, buttons, fields, selection, badges, listing card and navigation](docs/lumina-overview.png)

## How it was made

- **Design in Figma**: I defined the foundations (colours, typography,
  spacing, radii) and designed the core components with all their
  variants and states. Figma is the source of truth.
- **Design tokens**: the foundations are stored as tokens in
  `tokens/tokens.json` and turned into CSS variables, so the code never
  uses hard-coded values.
- **Built with AI**: I used Claude as a coding partner to turn the Figma
  components into React + TypeScript components (Tailwind CSS) that
  match the tokens and Figma variant names.
- **Accessible by default**: keyboard navigation, visible focus rings,
  accessible names and WCAG AA colour contrast.
- **Documented in Storybook**: each component has stories showing every
  variant and state, so designers and developers share one reference.

## Foundations

- **Colours**: Primary #6366F1, Secondary #8B5CF6, Tertiary #06B6D4, Neutral #0F172A
- **Typography**: DM Serif Display for headlines, Manrope for text and prices
- **Components**: buttons, icon buttons, fields, select, segmented control,
  range slider, badges (including DPE / GES energy labels), listing card, navigation

## Run it locally

```bash
npm install
npm run storybook
```

---

Designed by Claire Pons, Product Designer. Portfolio: [clairepons.framer.ai](https://clairepons.framer.ai)
