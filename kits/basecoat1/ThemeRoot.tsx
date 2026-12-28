import { useLayoutEffect } from "react";
import type { ThemeRootProps } from "../../src/login/ui-contract";
import { primaryTokens } from "./color";
import "./theme.css";

/**
 * Basecoat's theme is a set of CSS variables on `<html>`, and its dark scheme the class `dark`
 * there. Nothing is drawn around the page.
 *
 * The direction needs no code: Basecoat is written with logical properties and follows the
 * `dir` attribute the template sets on `<html>`.
 */
export function ThemeRoot(props: ThemeRootProps) {
    const { settings, scheme, children } = props;

    const { primaryColor, radius } = settings;

    useLayoutEffect(() => {
        const root = document.documentElement;

        root.classList.toggle("dark", scheme === "dark");

        return () => root.classList.remove("dark");
    }, [scheme]);

    useLayoutEffect(() => {
        const variables: Record<string, string | undefined> = {};

        if (primaryColor !== undefined) {
            const { primary, primaryForeground } = primaryTokens(primaryColor, scheme);

            variables["--primary"] = primary;
            variables["--primary-foreground"] = primaryForeground;
            // The focus ring is drawn in half of this colour.
            variables["--ring"] = primary;
        }

        if (radius !== undefined) {
            // Basecoat rounds buttons and fields with `--radius` less 2px, cards with more.
            // The setting is the radius of buttons and fields; 0 makes cards square as well.
            variables["--radius"] = radius === 0 ? "0px" : `${radius + 2}px`;
        }

        const { style } = document.documentElement;

        for (const [name, value] of Object.entries(variables)) {
            if (value !== undefined) {
                style.setProperty(name, value);
            }
        }

        return () => {
            for (const name of Object.keys(variables)) {
                style.removeProperty(name);
            }
        };
    }, [primaryColor, radius, scheme]);

    return <>{children}</>;
}
