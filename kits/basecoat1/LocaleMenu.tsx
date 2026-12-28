import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { LocaleMenuProps } from "../../src/login/ui-contract";
import { Icon } from "./Icon";

function getItems(menu: HTMLElement | null): HTMLElement[] {
    return [...(menu?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [])];
}

/**
 * Basecoat's dropdown menu: its markup and its styles, with the behaviour of its script
 * written for React (the script would change attributes of elements that React draws).
 *
 * The button opens the menu; with the keyboard the first entry gets the focus (the last one
 * with the up arrow). Arrow keys, Home and End move, a letter jumps to the next language
 * that starts with it, Escape closes and gives the focus back to the button, Tab closes and
 * moves on. The entries are links: Enter follows the one in focus.
 */
export function LocaleMenu(props: LocaleMenuProps) {
    const { label, current, languages } = props;

    const [isOpen, setIsOpen] = useState(false);

    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    /** What gets the focus when the menu opens. */
    const focusOnOpen = useRef<"menu" | "first" | "last">("menu");

    const menuId = useId();

    const open = (focus: "menu" | "first" | "last") => {
        focusOnOpen.current = focus;
        setIsOpen(true);
    };

    const close = (options: { returnFocus: boolean }) => {
        setIsOpen(false);

        if (options.returnFocus) {
            triggerRef.current?.focus();
        }
    };

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const items = getItems(menuRef.current);
        const target =
            focusOnOpen.current === "first"
                ? items[0]
                : focusOnOpen.current === "last"
                  ? items.at(-1)
                  : menuRef.current;

        target?.focus();

        const closeWhenOutside = (event: PointerEvent) => {
            if (event.target instanceof Node && rootRef.current?.contains(event.target) !== true) {
                setIsOpen(false);
            }
        };

        document.addEventListener("pointerdown", closeWhenOutside);

        return () => document.removeEventListener("pointerdown", closeWhenOutside);
    }, [isOpen]);

    const onTriggerKeyDown = (event: KeyboardEvent) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            open(event.key === "ArrowDown" ? "first" : "last");
        }
    };

    const onMenuKeyDown = (event: KeyboardEvent) => {
        const items = getItems(menuRef.current);
        const index = items.indexOf(document.activeElement as HTMLElement);

        const moveTo = (next: number) => {
            event.preventDefault();
            items[Math.max(0, Math.min(next, items.length - 1))]?.focus();
        };

        switch (event.key) {
            case "ArrowDown":
                return moveTo(index + 1);
            case "ArrowUp":
                return moveTo(index === -1 ? items.length - 1 : index - 1);
            case "Home":
                return moveTo(0);
            case "End":
                return moveTo(items.length - 1);
            case "Escape":
                event.preventDefault();
                return close({ returnFocus: true });
            case "Tab":
                // The focus goes on to the next control of the page by itself.
                return close({ returnFocus: false });
            case " ":
                // A link is followed with Enter; an entry of a menu also with the space bar.
                event.preventDefault();
                return items[index]?.click();
            default: {
                if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) {
                    return undefined;
                }

                const letter = event.key.toLocaleLowerCase();
                const after = [...items.slice(index + 1), ...items.slice(0, index + 1)];

                return after
                    .find(item => (item.textContent ?? "").trim().toLocaleLowerCase().startsWith(letter))
                    ?.focus();
            }
        }
    };

    return (
        <div
            ref={rootRef}
            className="dropdown-menu"
            onBlur={event => {
                // Moving on with Tab. A click elsewhere is seen by the listener above; the
                // focus going nowhere (Safari, when the button is clicked) closes nothing.
                if (
                    event.relatedTarget instanceof Node &&
                    !event.currentTarget.contains(event.relatedTarget)
                ) {
                    setIsOpen(false);
                }
            }}
        >
            <button
                ref={triggerRef}
                id="kc-current-locale-link"
                type="button"
                className="btn"
                data-variant="ghost"
                aria-label={`${label}: ${current.label}`}
                aria-haspopup="menu"
                aria-controls={menuId}
                aria-expanded={isOpen}
                onClick={event => {
                    if (isOpen) {
                        close({ returnFocus: false });
                    } else {
                        // `detail` is 0 when the click comes from Enter or the space bar.
                        open(event.detail === 0 ? "first" : "menu");
                    }
                }}
                onKeyDown={onTriggerKeyDown}
            >
                <Icon name="globe" data-icon="inline-start" />
                {current.label}
            </button>
            <div data-popover="" data-align="end" aria-hidden={!isOpen} className="max-h-[60vh]">
                {/* oxlint-disable-next-line jsx-a11y/interactive-supports-focus -- focused by the code above, not with Tab */}
                <div
                    ref={menuRef}
                    id={menuId}
                    role="menu"
                    tabIndex={-1}
                    aria-label={label}
                    onKeyDown={onMenuKeyDown}
                >
                    {languages.map(({ languageTag, label: languageLabel, href }, index) => (
                        <a
                            key={languageTag}
                            id={`language-${index + 1}`}
                            role="menuitem"
                            tabIndex={-1}
                            href={href}
                            lang={languageTag}
                            aria-current={languageTag === current.languageTag ? "true" : undefined}
                        >
                            {languageLabel}
                            {languageTag === current.languageTag && <Icon name="check" className="ms-auto" />}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
