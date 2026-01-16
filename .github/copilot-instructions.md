# Copilot Instructions for Tenent

## Project Overview

**Tenent** is a React 19 + Vite 7 web application with ESLint for code quality. This is a modern frontend starter template using:
- **Framework**: React 19.2.0 with React DOM
- **Build Tool**: Vite 7.2.4 (HMR enabled for fast development)
- **Linting**: ESLint 9.39.1 with React Hooks plugin
- **Module Type**: ES modules (`"type": "module"` in package.json)

## Critical Developer Workflows

### Development
```bash
npm run dev    # Starts Vite dev server with HMR (hot module reloading)
```
Changes to `.jsx` files automatically refresh the browser via Vite's Fast Refresh plugin. No manual refresh needed.

### Production Build
```bash
npm run build  # Outputs to /dist directory
npm run preview  # Preview production build locally
```

### Code Quality
```bash
npm run lint   # Runs ESLint across all .js/.jsx files
```

## Architecture & Patterns

### File Structure
```
src/
  main.jsx      # React entry point - renders App to #root
  App.jsx       # Root component with useState example
  App.css       # Component-scoped styles
  index.css     # Global styles
  assets/       # Static assets (images, SVGs)
```

### Component Pattern
- **Functional components only** - React 19 with hooks
- **State management**: Use `useState` directly (no Context, Redux, or state library by default)
- **Example**: [App.jsx](src/App.jsx) shows the standard pattern with `useState` for counter

### Key Entry Points
- **HTML**: [index.html](index.html) with `<div id="root">` mount point
- **React Root**: [main.jsx](src/main.jsx) creates React root and renders `<App />`
- **App Component**: [App.jsx](src/App.jsx) is the root component

## ESLint Configuration

**Key Rules** ([eslint.config.js](eslint.config.js)):
- Extends: `js.configs.recommended`, `reactHooks.configs.flat.recommended`, `reactRefresh.configs.vite`
- Ignored: `/dist` directory (build output)
- Component naming: Variables starting with `[A-Z_]` exempt from "no-unused-vars" (allows uppercase utility vars)
- JSX support enabled with `ecmaFeatures: { jsx: true }`

**Common violations to avoid**:
- Unused variables (unless they start with `_` or uppercase)
- React Hooks rules violations (must follow Hook rules)
- `react-refresh` needs default export for HMR to work on components

## Import/Export Patterns

- **Default exports** for components: `export default App` (required for Fast Refresh in Vite)
- **Named exports** for utilities and constants
- **Asset imports**: Use relative paths for CSS and SVGs (`import './App.css'`, `import logo from './assets/logo.svg'`)
- Vite alias: `/` resolves to public folder (`/vite.svg`)

## CSS & Styling

- CSS files are component-scoped: `App.css` imported only in `App.jsx`
- Global styles in [index.css](src/index.css)
- Vite handles CSS modules and regular CSS - no build config needed

## Important Dependencies & Plugins

- **@vitejs/plugin-react**: Enables Fast Refresh (JSX transformation with Babel)
- **react-hooks/eslint-plugin**: Enforces Rules of Hooks
- **react-refresh**: Handles module hot reload for functional components

## When Making Changes

1. **New components**: Create in `/src` with `.jsx` extension, use functional components with hooks
2. **Styles**: Co-locate CSS files with components (e.g., `Button.jsx` + `Button.css`)
3. **Before commit**: Run `npm run lint` to catch violations
4. **Testing**: No test runner configured - consider adding Vitest if needed
5. **TypeScript**: Not configured; project uses JSX without type checking. Reference [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) if types are needed

## Common Pitfalls

- Don't use named exports for components intended for Fast Refresh - always use default export
- Don't put heavy logic in component renders - extract to custom hooks
- React Compiler is intentionally disabled (see README) due to performance impact on dev/build
