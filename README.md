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
  styles/
    tokens.css    design tokens: colour, type, spacing, shape, motion, breakpoints
    global.css    reset and document-level defaults
  test/setup.ts   test environment setup
  App.tsx         page composition
  main.tsx        entry point
```
