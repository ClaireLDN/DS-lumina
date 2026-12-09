# Lumina UI: instructions for Claude

Source of truth is the Figma file (https://www.figma.com/design/Ee7RJUbUMxityBpccg6tSo). Read plan.md first.

## Rules
- Never hard-code colours, sizes or radii. Use tokens: semantic colour utilities (`bg-bg-primary`, `text-text-default`, `border-border-strong`, `text-text-error`), `rounded-md`, and CSS variables (`var(--size-control-md)`, `var(--space-16)`).
- Tailwind default spacing matches the Figma space tokens (space/16 = `p-4`, space/8 = `p-2`, space/24 = `p-6`).
- Text styles are utilities in `src/styles/index.css`: `type-h1`, `type-body`, `type-label`, `type-price`, etc. Headlines use Bodoni Moda; everything else Manrope; prices Manrope Bold.
- Tailwind only sees complete class names. Never build class names with template strings (`type-${x}`): use lookup objects.
- Tokens are generated: edit `tokens/tokens.json`, then `npm run tokens`. Never edit `src/styles/tokens.css`.
- Component props mirror Figma variant names (Style, Size, State, ...) in camelCase. Interaction states (hover, focus, pressed) are real CSS states; stories also show them via a `forcedState` prop or `data-state` attribute only where needed for documentation.
- Every component: keyboard accessible, visible focus ring, accessible names, French default copy, a `*.stories.tsx` covering all variants and states.
- White text only on bg-primary or darker (white on #6366F1 fails AA). Form borders use `border-border-strong`; `border-border-default` is decorative.
- Light mode only.

## Commands
- `npm run storybook` (dev), `npm run build-storybook`, `npm run typecheck`, `npm run tokens`
