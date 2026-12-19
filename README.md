# Steady UI

**Live Storybook:** https://ifeorimolade-commits.github.io/steady-ui/

A token-based React + TypeScript component library documented in Storybook. It has three components: Button, Input and Card.

## Run it

```sh
npm install
npm run storybook        # docs at http://localhost:6006
npm run build-storybook  # static build in storybook-static/
npm run typecheck
npm test                 # story tests and a11y checks (first: npx playwright install chromium)
```

## Tokens (`src/tokens/tokens.css`)

- **Color:** `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-primary`, `--color-primary-hover`, `--color-on-primary`, `--color-border`, `--color-focus`, `--color-danger`
- **Space:** `--space-1` to `--space-6` (4, 8, 12, 16, 24, 32px)
- **Radius:** `--radius-sm` (6px), `--radius-md` (12px)
- **Type:** `--font-sans`, `--text-sm` (14px), `--text-md` (16px), `--text-lg` (20px)

## Accessibility decisions

- **All:** text meets WCAG AA (4.5:1), with ratios noted in `tokens.css`. Focus rings are always visible.
- **Button:** a real `<button>`. Disabled uses the `disabled` attribute and keeps a readable label. Loading sets `aria-busy`, ignores clicks and keeps focus, so keyboard users don't lose their place. The spinner stops under reduced motion.
- **Input:** a visible `<label>` tied by `useId`. Hint and error are linked with `aria-describedby`. Errors set `aria-invalid` and start with "Error:", so color is never the only signal. Required fields say "(required)".
- **Card:** an `<article>` named by its `<h3>` heading, so place it under an `<h2>`. Its action is the shared Button.
