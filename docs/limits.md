# Limits

What the theme does not do, and what was decided on purpose.

## Colour contrast

Basecoat's own colours have the contrast WCAG 2 level AA asks for text (4.5:1) in both colour schemes: axe
reports no contrast violation on any page, and the end-to-end tests check the pages with contrast included.
Three things are worth knowing:

- **Your primary colour, light scheme.** `LOGIN_THEME_PRIMARY_COLOR` is used as it is given, for the main button
  and for links on the white card. Choose a colour with at least 4.5:1 against white, for example `#1447e6`
  (6.8:1, Tailwind's `blue-700`); this is tested. In the dark scheme the theme lightens the colour itself, see
  [configuration.md](configuration.md).
- **The focus ring.** Focus is shown as Basecoat shows it: the border of the control takes the ring colour and a
  ring of 3 px in half of that colour is drawn around it (a link gets a ring of 2 px in the full colour). In the
  light scheme that colour has 2.6:1 against the white card, less than the 3:1 WCAG 1.4.11 asks of such a mark
  (the dark scheme has 3.8:1). With a primary colour set, the ring has that colour.
- **A choice under the pointer.** On the pages that offer a list of choices (authenticators, organizations) the
  description of a choice is Basecoat's muted text; while the pointer is over the button its background is
  Basecoat's muted colour, and the two have 4.3:1 in the light scheme.

## Differences from Basecoat

- The danger button ("Confirm deletion") is filled with Basecoat's red and has white text. Basecoat's own is pale
  red with red text, a contrast of 4:1.
- Text buttons ("Try another way") and links are always underlined; Basecoat underlines a link button only under
  the pointer.
- Basecoat's scripts are not loaded. The language menu is its dropdown menu with the same keys (arrows, Home,
  End, letters, Escape); selects are the browser's own (`select`), not Basecoat's custom select.
- Basecoat has one look for an alert and one for an error. Success, information and warning share the first and
  differ by their icon.
- The error under a field is announced politely (`aria-live="polite"`), not as an alert as in Basecoat's example:
  Keycloak's errors are on the page when it loads.
- Basecoat names Geist as its font and ships no font files; neither does the theme. The page uses Geist where it
  is installed and the system's font otherwise.

## Browsers

Tailwind CSS 4, on which Basecoat is built, needs Safari 16.4, Chrome 111 or Firefox 128, or later. Older
browsers are not supported.

## Not included

- The account console, the admin console and e-mails. They keep Keycloak's own look.
- Marks of identity providers that are not in Simple Icons (Microsoft, LinkedIn) or that the theme does not know:
  the button shows the provider's name only.
- Custom pages added by Keycloak extensions. See "Styling a custom page" in Keycloakify's documentation.

## Differences from Keycloakify's default pages

- Positive `tabindex` values are gone: the tab order is the order on the page.
- The consent page shows the links to the client's terms and privacy policy, as Keycloak's own template does
  (Keycloakify's page prints the policy's address as text instead).
- The screen-reader text "Warning alert:" on the recovery codes page, an English text that is not one of
  Keycloak's messages, is not shown; the alert is announced by its role.
- Element ids that only held PatternFly's layout together are gone: `kc-header`, `kc-content-wrapper`,
  `kc-form-wrapper`, `kc-locale-wrapper`, `kc-locale-dropdown`, `language-switch1`, `kc-registration-container`
  and `kc-form-options` on pages where it was empty.

## Not tried

A real phone, real Safari (WebKit is tested through Playwright), a screen reader, Windows contrast themes,
Keycloak versions other than the ones in [compatibility.md](compatibility.md), reCAPTCHA with a real key, a real
passkey.
