# Changelog

All notable changes to `andy-b-ui` are documented here. The project follows
[Semantic Versioning](https://semver.org/): while it is `0.x`, a **minor** bump may
include breaking changes and a **patch** bump never does.

## 0.2.0

### Added
- `Dialog` (`DialogContent`, `DialogHeader`, `DialogFooter`, `DialogTitle`, `DialogDescription`, `DialogClose`, ...) with a built-in close button (`showCloseButton`).
- `Sheet` (side drawer) with `side` (`right` | `left` | `top` | `bottom`) and `fullScreenOnMobile`, plus `SheetHeader`, `SheetBody` and `SheetFooter` layout parts.
- `Select` (Radix) with groups, labels, separators and disabled items.
- `Textarea`.
- `Tooltip` (brings its own provider) and `TooltipProvider`.
- `Toaster` and `toast` (built on sonner, themed with the library tokens).
- `Alert` with `default`, `destructive`, `success` and `warning` variants.
- `Spinner` with sizes and an accessible label (`label={null}` when decorative).
- `FormField`: label, hint and error around one control, wired up with `id`, `aria-describedby`, `aria-invalid` and `aria-required`.
- `Button` variant `brand` and sizes `touch` / `icon-touch` (44px touch targets).
- Tokens: `--brand` / `--brand-foreground` (default to primary; override per business to re-theme a branded surface), `--success`, `--warning`, and `--spacing-tap` (`h-tap`, `min-h-tap`, `size-tap`).
- Shared `ab-*` keyframes for overlay, dialog and sheet animations, shortened under `prefers-reduced-motion`.
- Storybook stories for every new component; axe checks now fail story tests (`a11y.test: 'error'`).

### Changed
- `variables.css` now sets the default border and outline color to `--border` / `--ring` (base layer). Before, consuming apps got Tailwind v4's `currentColor` borders, so cards, tables and inputs had near-black borders outside Storybook.
- Light-mode `--muted-foreground` darkened from `oklch(0.556 0 0)` to `oklch(0.5 0 0)` so muted text on `--muted` meets WCAG AA contrast.
- Storybook's `index.css` imports `styles/variables.css` instead of keeping a copy of the tokens.
- `InputProps` is now a type alias (no API change).

## 0.1.2

- Table row actions menu.

## 0.1.1 and earlier

- Initial components: avatar, badge, button, card, checkbox, dropdown-menu, input, label, separator, switch, table, tabs.
