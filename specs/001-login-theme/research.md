# Research

## What exists (2026-12-28)

| Library    | npm downloads / month | Reusable Keycloakify theme                                                   |
| ---------- | --------------------- | ---------------------------------------------------------------------------- |
| MUI        | 62.8 M                | a starter on the official list, last changed 2026-07, not packaged           |
| Bootstrap  | 34.2 M                | none                                                                         |
| Ant Design | 23.8 M                | none                                                                         |
| Mantine    | 18.2 M                | none                                                                         |
| Chakra UI  | 9.7 M                 | none current (one for Chakra 1 and Keycloakify 2)                            |
| daisyUI    | 6.7 M                 | none                                                                         |
| shadcn/ui  | —                     | `@oussemasahbeni/keycloakify-login-shadcn`, maintained, on the official list |
| Basecoat   | 0.4 M                 | none                                                                         |

Sources: the "Starter Themes" page of the Keycloakify documentation, GitHub repository and code search, the npm
registry.

## Decisions

- **Classic Keycloakify 11 project, not an extension package.** `npx keycloakify init` can install a theme from
  npm, but that route is built on `@keycloakify/login-ui`, whose README says not to use it yet. A project that
  ejects every page works with the stable API and can be cloned and changed, which is how Keycloakify themes are
  shared today. Reconsider when `login-ui` is announced.
- **A UI contract between pages and library.** 38 pages times six libraries would be 228 pages to keep correct.
  With the contract there are 38 pages and six small adapters (26 components each), and a fix to a page is the same
  file in every theme.
- **Basecoat's classes, not its scripts.** Basecoat styles plain elements, so Keycloak's forms are posted by the
  browser as they are: inputs, checkboxes, radios and the native `select` need no help (Basecoat's custom select
  would need its script and a hidden input). Its scripts look for elements in the page and change their
  attributes, which React draws as well; the one interactive part the login pages need, the language menu, is a
  React component on Basecoat's dropdown markup with the keys of Basecoat's script.
- **Password toggle in an input group.** Basecoat's input group puts a real button into the frame of the field;
  it is reached with Tab after the field.
- **The `hidden` attribute.** Tailwind's reset hides `[hidden]` with `!important`, so a script that shows a
  hidden form with `style.display = "block"` (the passkey page) would do nothing. A rule in a cascade layer
  declared before Tailwind's gives such an element its inline style back (`src/login/ui/theme.css`).
- **Tailwind scans `src/login/ui/` only** (`source(none)` and one `@source`): a utility class written in a page
  would not be compiled, which keeps pages free of them.
- **The Vega style**, Basecoat's default. Another style pack is another `@import` in `theme.css`, and a look at
  the radius setting, which relies on how Vega rounds buttons.
- **Primary colour and radius as Basecoat's variables.** `--primary` with a computed `--primary-foreground`;
  the colour is lightened in the dark scheme, where Basecoat's own primary is light too. The radius setting is the
  radius of buttons and fields, so `--radius` is 2 px more.
- **A filled danger button.** Basecoat's destructive button has a contrast of 4:1; see `docs/limits.md`.
- **Brand marks from Simple Icons** (CC0) instead of the Font Awesome classes Keycloak sends, which need the
  default theme's stylesheets. Microsoft and LinkedIn are not in that collection and show their name only.
- **Settings as server environment variables**, the mechanism Keycloakify documents; the names are the same in
  every theme of the family (`LOGIN_THEME_*`).
- **Keycloakify's own stories as test data.** They cover 38 pages in many states and are maintained upstream.
- **Positive `tabIndex` values of the default theme are dropped**: the order of the page is the tab order.

## Open

- Whether to import only the Basecoat components the theme uses. The style pack is one file for all components,
  so a smaller stylesheet means a style pack of the theme's own.
- Whether to ship Geist, the font Basecoat names first. The theme ships no font; the system's is used.
