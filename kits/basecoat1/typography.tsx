import type { CodeBlockProps, HeadingProps, LinkProps, TextProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

/** Basecoat styles headings inside its components only; these are the sizes of a card's title. */
const headingClasses = {
    1: "text-xl leading-snug font-semibold wrap-anywhere",
    2: "text-base font-medium wrap-anywhere",
    3: "text-sm font-medium wrap-anywhere"
} as const;

export function Heading(props: HeadingProps) {
    const { id, level, children } = props;

    const HeadingTag = `h${level}` as const;

    return (
        <HeadingTag id={id} className={headingClasses[level]}>
            {children}
        </HeadingTag>
    );
}

/** Basecoat has tokens for muted text and for errors; green and amber are Tailwind's. */
const toneClasses = {
    default: undefined,
    info: undefined,
    muted: "text-muted-foreground",
    success: "text-green-700 dark:text-green-400",
    warning: "text-amber-700 dark:text-amber-400",
    error: "text-destructive"
} as const;

export function Text(props: TextProps) {
    const {
        id,
        as: TextTag = "span",
        tone = "default",
        size = "md",
        strong,
        live,
        className,
        children
    } = props;

    return (
        <TextTag
            id={id}
            className={cx(
                toneClasses[tone],
                size === "sm" && "text-xs",
                strong === true && "font-medium",
                TextTag !== "span" && "wrap-anywhere",
                className
            )}
            aria-live={live === true ? "polite" : undefined}
        >
            {children}
        </TextTag>
    );
}

/** Drawn by the rule for links in `theme.css`, which also reaches the links in Keycloak's texts. */
export function Link(props: LinkProps) {
    const { id, href, tabIndex, external = false, onClick, children } = props;

    return (
        <a
            id={id}
            href={href}
            tabIndex={tabIndex}
            aria-label={props["aria-label"]}
            onClick={onClick}
            {...(external && { target: "_blank", rel: "noopener noreferrer" })}
        >
            {children}
        </a>
    );
}

/** Basecoat's code block, wrapping its lines: a secret key must be readable on a phone. */
export function CodeBlock(props: CodeBlockProps) {
    const { id, children } = props;

    return (
        <div className="code-block">
            <pre id={id} data-wrap="" className="wrap-anywhere">
                <code>{children}</code>
            </pre>
        </div>
    );
}
