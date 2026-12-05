# Responsive hero challenge

A mobile-first React implementation of a responsive navigation header and hero section,
built from a Figma design across four breakpoints (376, 834, 1080 and 1358 px).

> Work in progress. This README grows with each milestone.

## Stack

- **Vite + React + TypeScript** (strict)
- **CSS Modules** with design tokens as CSS custom properties, no UI library
- **Vitest + React Testing Library** for component tests
- **ESLint + Prettier** for linting and formatting
- **GitHub Actions** for CI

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

## Project structure

```
src/
  features/
    navigation/   Navbar, MobileMenu (native modal dialog) and the shared link list
    hero/         Hero layout, CalloutPill and SignupForm
  components/ui/  base components, each with its CSS Module and tests
    Button/       Button and ButtonLink (primary, strong, neutral; md, lg)
    IconButton/   icon-only button with a required accessible label
    TextInput/    labelled input; the label can be visually hidden
    Link/         nav, menu, surface and inline link styles
    Heading/      semantic level chosen separately from visual size
    Text/         lead, body, small and overline text styles
    Container/    max-width wrapper
    Logo/, icons/ SVGs from the Figma export, coloured with currentColor
  assets/         hero illustration, extracted from the Figma export
  lib/cx.ts       class name helper
  styles/
    tokens.css    design tokens: colour, type, spacing, shape, motion, breakpoints
    global.css    reset and document-level defaults
  test/setup.ts   test environment setup
  App.tsx         page composition
  main.tsx        entry point
```
