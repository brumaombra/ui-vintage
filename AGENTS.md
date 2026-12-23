# UI Vintage: instructions for AI agents

These instructions are for agents that build UI in an app that depends on `@brumaombra/ui-vintage`, a Nuxt 4 component library with its own design tokens, motion system, and runtime flows. Reuse the library instead of building UI from scratch.

If you're changing the library itself, in its own repository, start from [section 5](#5-work-on-the-library-itself).

## 1. Read the catalog first

The complete API reference matching the installed version ships with the package:

`node_modules/@brumaombra/ui-vintage/COMPONENTS.md`

Search it (for example for `` ### `@brumaombra/ui-vintage/ ``, a component name, or a prop) instead of reading it top to bottom. It lists every entry point with its import line, components, props and defaults, events, slots, helpers, and examples. Never guess prop names: check them there.

## 2. Choose the component

Before writing a custom component, check the catalog's contents list. Common mappings:

- Searchable select → `combobox` (`ComboboxSelect`); plain select → `select`.
- Filter a list by several options at once, or pick several items from a short list inside a form → `multi-select` (`MultiSelect`); never a `ToggleGroup` of `type="multiple"` as a filter bar.
- Table with sorting or selection → `data-table`; KPI tiles → `single-value-card`; a compact row of numbers → `stat-strip`; a value over time → `line-chart` (an SVG chart, no charting library).
- Pick one item from a list (a language, a theme, a category, any setting with a few choices) → `option-picker-dialog` (`OptionPickerDialog`), opened from a `ListRow` that shows the current value; never build your own picker list.
- Pick several items from a list (friends to invite, add-ons, interests) → `checkbox` (`CheckboxGroup` of `CheckboxCard`s, the whole card toggles); never hand-style a card around a `Checkbox`.
- A dialog or a drawer of your own (a form, a picker, a list) → `responsive-dialog`: a sheet from the bottom on phones, a centered dialog (or a side panel with `desktop="panel"`) on larger screens.
- Confirmation → `showConfirmDialog` (`confirm-dialog`); notification → `showMessageToast` (`message-toast`); blocking load → `setBusy` (`busy-indicator`). These mount themselves, so don't add them to a template.
- Haptic feedback → `haptic()` or `useHaptics()` (`haptics`), only for taps that matter (a toggle, an action that went through or failed), never on every button.
- App layout with a sidebar → `dashboard-shell`; marketing or blog layout → `landing`; page title row → `page-header`.
- Empty and loading placeholders → `empty-state-card`, `loading-state-card`, `skeleton`.
- A term inside a text that shows its definition → `glossary-term` (`GlossaryTerm`); never your own popover around the words.
- Glossary pages with Nuxt Content (an A-Z index with a search, a page per term) → `glossary` (`GlossaryIndexPage`, `GlossaryTermPage`).
- Blog pages with Nuxt Content → `blog` (`BlogHeaderSection`, `BlogPostHeader`, `PostsList`, `TableOfContents`, `BlogContentRenderer`, ...).

Only build something new when no entry point fits, and compose it from library primitives (`card`, `button`, `field`, ...).

## 3. Follow the library conventions

- Import from explicit subpaths: `import { Button } from '@brumaombra/ui-vintage/button'`. Never import from `@brumaombra/ui-vintage/src/...`. Write the path literally: the Nuxt module follows these imports to generate only the classes of the components the app uses, so a component reached another way (a computed path, a file under `src/`) renders without its styles.
- Style with the semantic tokens (`bg-background`, `bg-card`, `bg-surface`, `bg-accent`, `bg-primary`, `text-foreground`, `text-muted-foreground`, `border-border`, `border-border-strong`, ...). They adapt to dark mode, so don't write `dark:` color variants or hard-coded colors for surfaces and text.
- Customize components through their props and the `class` prop (merged with tailwind-merge) rather than wrapping them in extra styled elements.
- Keep corners at `rounded` (the library's square look) and use `shadow-elevated-sm|md|lg|xl` for elevation, without glows or gradients. Every radius step resolves to the shared `--uv-radius` token, so change the token instead of passing other radii. Word spacing comes from the `--uv-word-spacing` token (-0.25em, tighter than the wide spaces of the monospace font), applied to every element from its own font size with a minimum gap for very small text, so don't add `word-spacing` to single elements.
- Change the brand color only through the six `--uv-primary-*` tokens (README, "Brand color"), set in the app stylesheet: never override the other custom properties of the library stylesheet, which are internal.
- Never restyle a library component from an app with `class` (padding, gaps, colors, borders, radius, shadows, typography, `!` modifiers, `[data-slot]` selectors): use its props and variants, and add a prop or variant to the library when one is missing. Layout classes (margins, width, flex/grid placement, visibility, entrance animations) are fine.
- Components that render a heading take `headingLevel` (1 to 6) to pick its tag: set it so the page's headings never skip a level (an `h1`, then `h2`, then `h3`). Use the same prop name for headings in the app's own components.
- `SectionTitle` (and `BlogSectionTitle`) owns the space under it (`mb-5 md:mb-6`): don't add margins, padding or `space-y` to the content that follows it.
- For motion, reuse the library utilities (`ease-spring`, `ease-out-expo`, `animate-uv-fade-up`, `animate-uv-pop`, `uv-floating-motion`). In custom transitions, name `scale`, `rotate`, and `translate` explicitly; Tailwind v4 doesn't animate them through `transform`.
- Icons are Hugeicons definitions: import each one from its own module (`import Rocket01Icon from '@hugeicons/core-free-icons/Rocket01Icon'`, never the `@hugeicons/core-free-icons` barrel, which makes the build parse the whole icon set) and pass them to `:icon` props, or render them with `HugeiconsIcon` from `@hugeicons/vue`. Both packages are peer dependencies, so the app must list them in its own `package.json`.
- Form controls use `v-model`. Mark invalid fields with `aria-invalid` and show messages with `FieldError`.
- Library strings are translated through vue-i18n (`uiVintage.*` keys). App copy belongs in the app's own locale files.
- Pass links as plain paths (`to: '/settings'`, `app-link-to="/"`), never `localePath()` results: the components render `NuxtLinkLocale`, which adds the language prefix and navigates client-side. External URLs work in the same props. For link buttons, give the `Button` a `to` (it renders the localized link itself), never a link wrapped around a button.

## 4. Check your work

- Every import path you used appears as an entry point in `COMPONENTS.md`.
- Every prop and event you used appears in that component's table.
- No new CSS reimplements something a component or token already provides.

## 5. Work on the library itself

UI Vintage is the public component library behind several Nuxt apps: it's published on npm and GitHub Packages, and it isn't an app. In its repository:

| Path | What's there |
| --- | --- |
| `src/components` | The components, one folder per entry point |
| `src/styles.css` | The design tokens and the shared utilities |
| `src/i18n` | The library's own texts, in every language |
| `demo-app` | The documentation site, with a live preview of every component, and the component tests |
| `scripts` | The generator of `COMPONENTS.md` |
| `.claude/skills/publish-npm` | How to release a new version |

- `COMPONENTS.md` is generated: run `npm run docs:components` after changing a public API, never edit it by hand.
- Every app gets a change as soon as it updates, so keep the existing props, events and imports working.
- Before a pull request, run the checks in the "Development" section of the README.
