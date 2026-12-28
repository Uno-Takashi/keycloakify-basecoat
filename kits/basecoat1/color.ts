/**
 * Arithmetic on the primary colour an administrator sets: Basecoat takes one colour and the
 * colour of the text on it, and leaves it to the theme to make the pair readable.
 */
import type { ColorScheme } from "../../src/login/ui-contract";

type Rgb = readonly [red: number, green: number, blue: number];

/** Basecoat's two choices for text on the primary colour, with their values in sRGB. */
const lightText = { token: "oklch(0.985 0 0)", rgb: [250, 250, 250] } as const;
const darkText = { token: "oklch(0.205 0 0)", rgb: [23, 23, 23] } as const;

/** Basecoat's card in the dark scheme, `oklch(0.205 0 0)`: links are read on it. */
const darkCard: Rgb = [23, 23, 23];

/** What WCAG 2 level AA asks of text. */
const readable = 4.5;

function parseHex(color: string): Rgb | undefined {
    const digits = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(color)?.[1];

    if (digits === undefined) {
        return undefined;
    }

    const full = digits.length === 3 ? [...digits].map(digit => digit + digit).join("") : digits;
    const channel = (start: number) => Number.parseInt(full.slice(start, start + 2), 16);

    return [channel(0), channel(2), channel(4)];
}

function toHex(rgb: Rgb): string {
    return `#${rgb.map(channel => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;
}

/** A channel of sRGB without its gamma curve. */
function linear(channel: number): number {
    const value = channel / 255;

    return value <= 0.040_45 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

/** Relative luminance, as WCAG 2 defines it. */
function luminance([red, green, blue]: Rgb): number {
    return 0.2126 * linear(red) + 0.7152 * linear(green) + 0.0722 * linear(blue);
}

function contrast(first: Rgb, second: Rgb): number {
    const [darker, lighter] = [luminance(first), luminance(second)].toSorted((a, b) => a - b);

    return ((lighter ?? 0) + 0.05) / ((darker ?? 0) + 0.05);
}

/** The colour, mixed with white in steps until it can be read on the dark card. */
function lightenForDarkScheme([red, green, blue]: Rgb): Rgb {
    for (let share = 0; share < 1; share += 0.05) {
        const mix = (channel: number) => channel + (255 - channel) * share;
        const mixed: Rgb = [mix(red), mix(green), mix(blue)];

        if (contrast(mixed, darkCard) >= readable) {
            return mixed;
        }
    }

    return [255, 255, 255];
}

/**
 * The values of `--primary` and `--primary-foreground` for a primary colour.
 *
 * In the light scheme the colour is the administrator's, unchanged. In the dark scheme it is
 * lightened as far as needed to be read as link text on the dark card. The text on the colour
 * is the lighter or the darker of Basecoat's two, whichever has more contrast.
 */
export function primaryTokens(
    color: string,
    scheme: ColorScheme
): { primary: string; primaryForeground: string | undefined } {
    const given = parseHex(color);

    if (given === undefined) {
        // Not a colour this file can calculate with: Basecoat's own text colour stays.
        return { primary: color, primaryForeground: undefined };
    }

    const primary = scheme === "dark" ? lightenForDarkScheme(given) : given;
    const text = contrast(primary, lightText.rgb) >= contrast(primary, darkText.rgb) ? lightText : darkText;

    return { primary: scheme === "dark" ? toHex(primary) : color, primaryForeground: text.token };
}
