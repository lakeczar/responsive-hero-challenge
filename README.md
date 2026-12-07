# Responsive hero challenge

A mobile-first React implementation of a responsive navigation header and hero section,
built from a Figma design and its spec sheet across four breakpoints (376, 834, 1080 and
1358 px). The "Start free trial" form sends a GraphQL mutation.

**Live demo:** https://lakeczar.github.io/responsive-hero-challenge/

## Stack

- **Vite + React 19 + TypeScript** (strict)
- **CSS Modules** with design tokens as CSS custom properties, no UI library
- **Apollo Client** for the GraphQL mutation
- **Vitest + React Testing Library** for component tests
- **ESLint + Prettier** for linting and formatting
- **GitHub Actions** for CI and for deploying to GitHub Pages

## Getting started

Requires Node 22 (see `.nvmrc`).

```bash
npm install
npm run dev        # http://127.0.0.1:5317
```

## Scripts

| Script                 | What it does                       |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | Start the dev server               |
| `npm run build`        | Typecheck and build for production |
| `npm run preview`      | Serve the production build locally |
| `npm test`             | Run the test suite once            |
| `npm run test:watch`   | Run tests in watch mode            |
| `npm run lint`         | Lint with ESLint                   |
| `npm run typecheck`    | Typecheck without emitting         |
| `npm run format`       | Format with Prettier               |
| `npm run format:check` | Check formatting without writing   |

## How it is built

### Design tokens, then components, then features

- **Tokens** (`src/styles/tokens.css`) come in two tiers. Primitives hold the raw values
  from the spec sheet (`--color-indigo-500`). Semantic tokens name the role
  (`--color-action-primary`) and are the only ones components use, so a rebrand or a
  theme changes one file.
- **Base components** (`src/components/ui`) are small, typed and unaware of the page:
  `Button`, `IconButton`, `TextInput`, `Link`, `Heading`, `Text`, `Container`. Each owns
  its CSS Module. Accessibility rules are part of the types where possible, for example
  `IconButton` and `TextInput` cannot be rendered without a label.
- **Features** (`src/features`) compose the base components into the navbar and the
  hero, and own the layout and behaviour specific to them.

### Responsive layout

The CSS is mobile-first with `min-width` queries at 834, 1080 and 1358 px. One grid
explains every frame: a 1280 px container, two equal columns and a 32 px gutter. The
illustration keeps its 625 × 624 size and is clipped by its column, as in the design,
instead of being scaled. Font sizes are in `rem` so they follow the user's browser
setting.

Where the spec sheet and the Figma frames differ, the spec sheet wins.

### Mobile menu

The menu is a native modal `<dialog>`. The browser provides the focus trap, Escape to
close, focus return to the trigger and an inert page behind it, which is behaviour that
is easy to get subtly wrong by hand. The open and close animations (500 ms and 300 ms,
as specified) are CSS only, using `@starting-style` and `transition-behavior:
allow-discrete`. Browsers without those features show and hide the menu without the
animation. The menu closes itself if the viewport grows past the mobile breakpoint.

### Signup mutation

Submitting the form calls `createUser` on [GraphQLZero](https://graphqlzero.almansi.me/),
a public mock API, through Apollo Client's `useMutation`.

- The call goes straight from the browser to the API, so the app stays a static site.
- The two other "Start free trial" buttons, in the nav bar and the mobile menu, link to
  the email field and focus it, so every call to action leads to the same form.
- The mutation is a `TypedDocumentNode`, so variables and the result are type-checked.
- The form asks only for an email, as designed, but the API also requires `name` and
  `username`. Both are derived from the part of the email before the `@`
  (`src/features/hero/createUser.ts`).
- GraphQL reports failures inside a `200 OK` response. Apollo turns both those and
  network failures into one `error` state, and the form shows one message for either.
- GraphQLZero does not store anything: every successful call returns the user with
  id `11`.

### Accessibility

- Semantic landmarks: `header`, two labelled `nav`s, `main`, and a `section` named by
  its heading.
- A visible `:focus-visible` ring on every interactive element, with a variant for
  light surfaces.
- The email field has a real label, hidden visually. A validation error is linked to
  the field with `aria-describedby` and moves focus back to it, so it is read with the
  field. Request errors and the confirmation are announced through a live region.
- While the request is in flight the button is `aria-disabled` and `aria-busy` instead
  of `disabled`, so it keeps keyboard focus.
- `prefers-reduced-motion` is respected, and hover styles apply only on devices that
  can hover.

### Testing

Tests exercise components the way a user would: by role and accessible name, with
`user-event`. The signup tests use Apollo's `MockedProvider`, so they cover the success,
pending, validation, network-error and GraphQL-error paths without touching the network.

## Additions beyond the design

The design shows only the resting state, so these are my own, styled with the existing
tokens:

- Hover states for buttons and links, and focus states for every control.
- One line of feedback under the form: a validation or request error, or a confirmation
  after a successful signup.
- A dimmed, busy submit button while the request is in flight. The design has no
  spinner, so none was added.

## Trade-offs and next steps

- **Apollo Client for one mutation** is more than this page needs; a `fetch` call would
  be a few lines and save about 60 kB of gzipped JavaScript. I chose it because it is what a
  production React and GraphQL codebase would already use, and it brings typed
  documents, consistent error handling and a mocking story for tests.
- **Types are written by hand** for the one operation. With more operations I would
  generate them from the schema with GraphQL Code Generator.
- **Client-side rendering only.** For a real marketing page I would render on the
  server (for example with Next.js) for faster first paint and SEO, and load the content
  from a CMS.
- **No visual regression tests.** Layout was checked against the design by measuring
  the rendered page at each breakpoint; Playwright screenshot tests would automate that.
- **Navigation links are placeholders** (`#product` and so on) because the design has
  one page.

## Project structure

```
src/
  api/client.ts   Apollo Client setup
  features/
    navigation/   Navbar, MobileMenu (native modal dialog) and the shared link list
    hero/         Hero layout, CalloutPill, SignupForm and the createUser mutation
  components/ui/  base components, each with its CSS Module; tests where there is behaviour
    Button/       Button and ButtonLink (primary, strong, neutral; md, lg)
    IconButton/   icon-only button with a required accessible label
    TextInput/    labelled input; the label can be visually hidden
    Link/         nav, menu, surface and inline link styles
    Heading/      display heading; the semantic level is a prop
    Text/         lead, body, small and overline text styles
    Container/    max-width wrapper
    Logo/, icons/ SVGs from the Figma export, coloured with currentColor
  assets/         hero illustration, extracted from the Figma export
  lib/            class name helper, email validation and a shared anchor id
  styles/
    tokens.css    design tokens: colour, type, spacing, shape, motion, breakpoints
    global.css    reset and document-level defaults
  test/           test environment setup and a render helper with a mocked client
  App.tsx         page composition
  main.tsx        entry point
```
