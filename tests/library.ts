/**
 * What the tests need to know about the component library of this theme.
 * Every other test file is the same in all themes of the family.
 */
export const library = {
    name: "Basecoat",

    /** The name of the theme in Keycloak, as in `vite.config.ts`. */
    themeName: "basecoat",

    /**
     * Where the first Keycloak of the end-to-end tests listens (the second one on the next
     * port). Each theme of the family has its own, so that their tests can run side by side.
     */
    e2ePort: 18130,

    /** Packages only `src/login/ui/` may import. */
    packages: /^(basecoat-css|tailwindcss|@tailwindcss\/|lucide-react)/,

    /**
     * Whether the library's own colours have the contrast WCAG AA asks for (4.5:1).
     * Basecoat's do, in both schemes: the pages are checked for contrast as they come.
     */
    paletteHasEnoughContrast: { light: true, dark: true },

    /** A primary colour with enough contrast in the light scheme: Tailwind's `blue-700`. */
    configuredPrimaryColor: "#1447e6"
} as const;
