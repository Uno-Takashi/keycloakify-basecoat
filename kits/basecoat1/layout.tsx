import type { CardProps, DividerProps, Gap, StackProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

export function Card(props: CardProps) {
    const { children, footer } = props;

    return (
        <div className="card">
            <section>{children}</section>
            {footer !== undefined && footer !== null && (
                <footer className="justify-center border-t text-center">{footer}</footer>
            )}
        </div>
    );
}

export function Divider(props: DividerProps) {
    const { children } = props;

    if (children === undefined || children === null) {
        return <hr />;
    }

    return (
        // Basecoat's margins pull the separator into the gap of a field group; here the
        // surrounding stack sets the gaps.
        <div className="field-separator my-0">
            {/* oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Basecoat's styles look for the attribute */}
            <hr role="separator" />
            {/* Basecoat paints the page's colour behind the text; this one stands on a card. */}
            <span className="bg-card">{children}</span>
        </div>
    );
}

const gapClasses: Record<Gap, string> = {
    none: "gap-0",
    xs: "gap-1",
    sm: "gap-2",
    md: "gap-4",
    lg: "gap-6"
};

const alignClasses = {
    start: "items-start",
    center: "items-center",
    end: "items-end",
    stretch: "items-stretch",
    baseline: "items-baseline"
} as const;

const justifyClasses = {
    start: "justify-start",
    center: "justify-center",
    end: "justify-end",
    between: "justify-between"
} as const;

export function Stack(props: StackProps) {
    const {
        id,
        as: StackTag = "div",
        direction = "column",
        gap = "md",
        align,
        justify,
        wrap = false,
        className,
        children
    } = props;

    return (
        <StackTag
            id={id}
            className={cx(
                "flex min-w-0",
                direction === "column" ? "flex-col" : "flex-row",
                gapClasses[gap],
                align !== undefined && alignClasses[align],
                justify !== undefined && justifyClasses[justify],
                wrap && "flex-wrap",
                className
            )}
        >
            {children}
        </StackTag>
    );
}
