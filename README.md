# andy-b-ui

Personal shared component library built on [shadcn/ui](https://ui.shadcn.com/) patterns, [Tailwind CSS v4](https://tailwindcss.com/), and [Radix UI](https://www.radix-ui.com/) primitives. Documented with [Storybook](https://storybook.js.org/).

## First-time publish setup

1. **Check/claim your package name.** The current name is `andy-b-ui`. Verify it's available on [npmjs.com](https://www.npmjs.com), or rename it to a scoped package (e.g. `@yourusername/ui`) by updating the `"name"` field in `package.json`.

2. **Log in to npm:**
   ```bash
   npm login
   ```

3. **Publish:**
   ```bash
   npm publish
   ```
   The `prepublishOnly` script runs `npm run build` automatically before publishing, so `dist/` is always up to date.

## Release process

1. Add your changes under a new version heading in `CHANGELOG.md`. Follow semver: while
   the library is `0.x`, breaking changes bump the **minor** version and everything else
   bumps the **patch** version.
2. Check that everything passes: `npm run lint`, `npx vitest run --project storybook`
   (story tests, including axe accessibility checks) and `npm run build`.
3. Bump and publish:

   ```bash
   npm version minor   # or patch / major; commits and tags the bump
   npm publish         # prepublishOnly runs the build
   git push --follow-tags
   ```

## Testing changes in a consuming app before publishing

Build the library and point the app at your local checkout:

```bash
# in andy-b-storybook
npm run build:watch          # rebuilds dist/ on every change

# in the app (e.g. quoter)
npm install ../andy-b-storybook --no-save
```

`--no-save` leaves `package.json` and the lockfile on the published version. Restart the
app's dev server after the first install. Run `npm install` in the app to go back to the
published package.

---

## Consuming in another project

### 1. Install

```bash
npm install andy-b-ui
```

### 2. Set up your app's global CSS

Your consuming app needs Tailwind CSS v4 installed. Then in your global CSS entry file (e.g. `globals.css` or `index.css`):

```css
@import "tailwindcss";
@import "andy-b-ui/styles";
@source "../node_modules/andy-b-ui/dist";
```

- `@import "andy-b-ui/styles"` — loads the shadcn color tokens (CSS variables for `--primary`, `--background`, etc.)
- `@source "../node_modules/andy-b-ui/dist"` — tells Tailwind to scan the library's built JS so it includes all utility classes the components use

> **Next.js note:** the `@source` path may need to be `"../../node_modules/andy-b-ui/dist"` depending on where your CSS file lives relative to `node_modules`.

### 3. Use components

```tsx
import { Button } from 'andy-b-ui'
import { Card, CardHeader, CardTitle, CardContent } from 'andy-b-ui'
import { Badge } from 'andy-b-ui'

export function MyPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello</CardTitle>
      </CardHeader>
      <CardContent className="flex gap-2">
        <Button>Click me</Button>
        <Badge variant="secondary">New</Badge>
      </CardContent>
    </Card>
  )
}
```

---

## Available components

| Component | Import |
|-----------|--------|
| `Button` | `import { Button } from 'andy-b-ui'` |
| `Input` | `import { Input } from 'andy-b-ui'` |
| `Label` | `import { Label } from 'andy-b-ui'` |
| `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `CardAction` | `import { Card, ... } from 'andy-b-ui'` |
| `Badge` | `import { Badge } from 'andy-b-ui'` |
| `Separator` | `import { Separator } from 'andy-b-ui'` |
| `Avatar`, `AvatarImage`, `AvatarFallback` | `import { Avatar, ... } from 'andy-b-ui'` |
| `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | `import { Tabs, ... } from 'andy-b-ui'` |
| `Switch` | `import { Switch } from 'andy-b-ui'` |
| `Checkbox` | `import { Checkbox } from 'andy-b-ui'` |
| `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell`, ... | `import { Table, ... } from 'andy-b-ui'` |
| `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, ... | `import { DropdownMenu, ... } from 'andy-b-ui'` |
| `Textarea` | `import { Textarea } from 'andy-b-ui'` |
| `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, ... | `import { Select, ... } from 'andy-b-ui'` |
| `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogFooter`, ... | `import { Dialog, ... } from 'andy-b-ui'` |
| `Sheet`, `SheetContent`, `SheetHeader`, `SheetBody`, `SheetFooter`, ... | `import { Sheet, ... } from 'andy-b-ui'` |
| `Tooltip`, `TooltipTrigger`, `TooltipContent` | `import { Tooltip, ... } from 'andy-b-ui'` |
| `Toaster`, `toast` | `import { Toaster, toast } from 'andy-b-ui'` |
| `Alert`, `AlertTitle`, `AlertDescription` | `import { Alert, ... } from 'andy-b-ui'` |
| `Spinner` | `import { Spinner } from 'andy-b-ui'` |
| `FormField` | `import { FormField } from 'andy-b-ui'` |
| `cn` (utility) | `import { cn } from 'andy-b-ui'` |

### Brand color

`--brand` / `--brand-foreground` default to the primary colors. Override them on any
element to re-theme everything inside it that uses `bg-brand`, `text-brand` or
`<Button variant="brand">`:

```tsx
<div style={{ '--brand': '#0f766e', '--brand-foreground': '#fff' } as React.CSSProperties}>
  <Button variant="brand">Approve Quote</Button>
</div>
```

---

## Development

### Run Storybook

```bash
npm run storybook
```

Opens at `http://localhost:6006`. Use the Light/Dark toggle in the toolbar to preview components in both themes.

### Adding a new component

1. Create `src/components/ui/my-component.tsx`
2. Create `src/components/ui/my-component.stories.tsx` alongside it
3. Export from `src/index.ts`

### Project structure

```
src/
  components/ui/     — components + co-located stories
  styles/
    variables.css    — shadcn color tokens (exported as andy-b-ui/styles)
  lib/
    utils.ts         — cn() utility (clsx + tailwind-merge)
  index.ts           — all package exports
  index.css          — full Tailwind + variables (used by Storybook/dev only)
```
