# Lumina Design System

Lumina is the design system behind **MONIMMO**, a real-estate website.
It gives the product a clean, minimal look and a consistent set of
reusable components.

![Lumina design system overview: colours, typography, buttons, fields, selection, badges, listing card and navigation](docs/lumina-overview.png)

## How it was made

### Step by step

| Step | What I did | Tools |
| :---: | --- | --- |
| **01** | Set the visual direction from a moodboard | ![Stitch](https://img.shields.io/badge/Stitch-4285F4?style=for-the-badge&logo=google&logoColor=white) |
| **02** | Built the design system in Figma | ![Claude](https://img.shields.io/badge/Claude-D97757?style=for-the-badge&logo=claude&logoColor=white) ![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white) |
| **03** | Designed the desktop and mobile pages | ![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white) |
| **04** | Checked accessibility | ![Claude](https://img.shields.io/badge/Claude-D97757?style=for-the-badge&logo=claude&logoColor=white) |
| **05** | Published the design system | ![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white) ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white) |
| **06** | Added a new font and a new logo | ![Claude](https://img.shields.io/badge/Claude-D97757?style=for-the-badge&logo=claude&logoColor=white) ![Figma](https://img.shields.io/badge/Figma-F24E1E?style=for-the-badge&logo=figma&logoColor=white) |
| **07** | Shipped the update through a branch | ![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white) |

### Under the hood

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
