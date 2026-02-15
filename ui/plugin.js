/**
 * Example UI plugin: Outer Space theme
 *
 * Demonstrates the two plugin capabilities implemented so far:
 * - routes: adds a new "Mission Control" page to the app
 * - theme: applies a dark, space-inspired colour scheme
 */
export default {
  // --- Route registration ---
  // Each route needs a path, a dynamic import for code splitting,
  // and optionally a label (lang key), nav visibility, and auth requirement.
  routes: [
    {
      path: '/missions',
      element: () => import('./pages/SpaceDashboard.jsx'),
      label: 'space.missions',
      nav: true,
      protected: true
    }
  ],

  // --- Theme customisation ---
  // Receives the full MUI createTheme options object and returns a modified copy.
  // The core palette, typography, and component overrides are all available to modify.
  theme: (themeOptions) => ({
    ...themeOptions,
    colorSchemes: {
      ...themeOptions.colorSchemes,
      light: {
        palette: {
          ...themeOptions.colorSchemes.light.palette,
          primary: {
            main: '#1a1a2e',
            contrastText: '#e0e0ff'
          },
          secondary: {
            main: '#16213e',
            contrastText: '#a8b4e0'
          },
          tertiary: {
            main: '#0f3460',
            contrastText: '#7ec8e3'
          },
          info: {
            main: '#7ec8e3'
          },
          success: {
            main: '#53d769'
          },
          warning: {
            main: '#e94560'
          },
          background: {
            default: '#0a0a23'
          }
        }
      },
      dark: {
        palette: {
          ...themeOptions.colorSchemes.dark.palette,
          primary: {
            main: '#e94560',
            contrastText: '#fff'
          },
          secondary: {
            main: '#0f3460',
            contrastText: '#a8b4e0'
          },
          tertiary: {
            main: '#16213e',
            contrastText: '#7ec8e3'
          },
          background: {
            default: '#0a0a14'
          }
        }
      }
    },
    typography: {
      ...themeOptions.typography,
      fontFamily: '"Space Mono", "Courier New", monospace'
    }
  })
}
