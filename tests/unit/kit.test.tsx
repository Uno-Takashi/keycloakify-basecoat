/**
 * What only the Basecoat kit does: its theme variables on `<html>` and the keys of its
 * language menu. The file has no counterpart in the sister themes; what every kit must do
 * is in `ui-contract.test.tsx`.
 */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";
import { readThemeSettings } from "../../src/login/settings";
import { LocaleMenu, ThemeRoot } from "../../src/login/ui";
import { primaryTokens } from "../../src/login/ui/color";

const lightText = "oklch(0.985 0 0)";
const darkText = "oklch(0.205 0 0)";

describe("primary colour", () => {
    test("is the administrator's in the light scheme, with the text that reads best on it", () => {
        expect(primaryTokens("#1447e6", "light")).toEqual({
            primary: "#1447e6",
            primaryForeground: lightText
        });
        expect(primaryTokens("#fde047", "light")).toEqual({
            primary: "#fde047",
            primaryForeground: darkText
        });
    });

    test("is lightened in the dark scheme until a link can be read on the dark card", () => {
        // #1447e6 has 2.6:1 against the card (#171717); #5b7eee has 4.8:1.
        expect(primaryTokens("#1447e6", "dark")).toEqual({ primary: "#5b7eee", primaryForeground: darkText });
        // Light enough as it is.
        expect(primaryTokens("#fde047", "dark").primary).toBe("#fde047");
    });

    test("is passed on unchanged when it is not a hex colour", () => {
        expect(primaryTokens("rebeccapurple", "dark")).toEqual({
            primary: "rebeccapurple",
            primaryForeground: undefined
        });
    });
});

describe("ThemeRoot", () => {
    const root = document.documentElement;

    test("sets Basecoat's dark class and variables on <html>, and takes them away again", () => {
        const settings = readThemeSettings({
            LOGIN_THEME_PRIMARY_COLOR: "#1447e6",
            LOGIN_THEME_RADIUS: "16"
        });

        const { rerender, unmount } = render(
            <ThemeRoot settings={settings} scheme="dark" direction="ltr">
                page
            </ThemeRoot>
        );

        expect(root.classList.contains("dark")).toBe(true);
        expect(root.style.getPropertyValue("--primary")).toBe("#5b7eee");
        expect(root.style.getPropertyValue("--primary-foreground")).toBe(darkText);
        expect(root.style.getPropertyValue("--ring")).toBe("#5b7eee");
        // Buttons and fields are rounded with `--radius` less 2px.
        expect(root.style.getPropertyValue("--radius")).toBe("18px");

        rerender(
            <ThemeRoot settings={settings} scheme="light" direction="ltr">
                page
            </ThemeRoot>
        );

        expect(root.classList.contains("dark")).toBe(false);
        expect(root.style.getPropertyValue("--primary")).toBe("#1447e6");

        unmount();

        expect(root.style.getPropertyValue("--primary")).toBe("");
        expect(root.style.getPropertyValue("--radius")).toBe("");
    });

    test("leaves Basecoat's own values alone without settings, and makes corners square for 0", () => {
        const { rerender } = render(
            <ThemeRoot settings={readThemeSettings({})} scheme="light" direction="ltr">
                page
            </ThemeRoot>
        );

        expect(root.getAttribute("style") ?? "").toBe("");

        rerender(
            <ThemeRoot
                settings={readThemeSettings({ LOGIN_THEME_RADIUS: "0" })}
                scheme="light"
                direction="ltr"
            >
                page
            </ThemeRoot>
        );

        expect(root.style.getPropertyValue("--radius")).toBe("0px");
    });
});

function renderMenu(): HTMLElement {
    render(
        <LocaleMenu
            label="Languages"
            current={{ languageTag: "en", label: "English" }}
            languages={[
                { languageTag: "de", label: "Deutsch", href: "/login?kc_locale=de" },
                { languageTag: "en", label: "English", href: "/login?kc_locale=en" },
                { languageTag: "ja", label: "日本語", href: "/login?kc_locale=ja" }
            ]}
        />
    );

    return screen.getByRole("button", { name: "Languages: English" });
}

function focused(): string | undefined {
    return document.activeElement?.id;
}

describe("LocaleMenu with the keyboard", () => {
    test("arrow keys open the menu and move through it; Escape gives the focus back", async () => {
        const trigger = renderMenu();

        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(trigger.getAttribute("aria-haspopup")).toBe("menu");

        trigger.focus();
        await userEvent.keyboard("{ArrowDown}");

        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        expect(screen.getByRole("menu").id).toBe(trigger.getAttribute("aria-controls"));
        expect(focused()).toBe("language-1");

        await userEvent.keyboard("{ArrowDown}");
        expect(focused()).toBe("language-2");
        expect(document.activeElement?.getAttribute("aria-current")).toBe("true");

        await userEvent.keyboard("{End}{ArrowDown}");
        expect(focused()).toBe("language-3");

        await userEvent.keyboard("{Home}");
        expect(focused()).toBe("language-1");

        await userEvent.keyboard("e");
        expect(focused()).toBe("language-2");

        await userEvent.keyboard("{Escape}");

        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(document.activeElement).toBe(trigger);
        expect(screen.queryByRole("menu")).toBeNull();
    });

    test("the up arrow opens it at the last language; Tab and a click elsewhere close it", async () => {
        const trigger = renderMenu();

        trigger.focus();
        await userEvent.keyboard("{ArrowUp}");
        expect(focused()).toBe("language-3");

        await userEvent.keyboard("{Tab}");
        expect(trigger.getAttribute("aria-expanded")).toBe("false");

        await userEvent.click(trigger);
        expect(trigger.getAttribute("aria-expanded")).toBe("true");

        await userEvent.click(document.body);
        expect(trigger.getAttribute("aria-expanded")).toBe("false");
    });
});
