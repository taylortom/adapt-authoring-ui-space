# Test Plugin: Outer Space

Example UI plugin demonstrating the plugin architecture. Adds a space-themed mission control page and overrides the app colour scheme with deep navy/nebula tones.

## What it demonstrates

### Route registration (`routes`)
- Adds a `/missions` page with `nav: true` so it appears in the navigation bar
- Uses a dynamic import for code splitting (`() => import('./pages/SpaceDashboard.jsx')`)
- The page imports core UI components via the `@adapt-ui` alias

### Theme customisation (`theme`)
- Overrides both light and dark colour schemes with space-inspired palettes
- Changes typography to a monospace font (Space Mono)
- Shows how to spread existing options to preserve unmodified values

## How to test

Set the `UI_PLUGIN_DIRS` environment variable to point at this directory before starting the app:

```bash
UI_PLUGIN_DIRS=ui/test-plugin npm start
```

The Vite plugin will pick up `ui/test-plugin/plugin.js` and merge its routes and theme into the build.
