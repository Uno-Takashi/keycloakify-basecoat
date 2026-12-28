import type {
    ButtonProps,
    ChoiceButtonProps,
    IconButtonProps,
    LinkButtonProps
} from "../../src/login/ui-contract";
import { cx } from "./classes";
import { Icon } from "./Icon";

/** Basecoat's `data-variant`; its primary button is the one without the attribute. */
const variants = {
    primary: undefined,
    default: "outline",
    danger: "destructive",
    text: "link"
} as const;

/**
 * Two places where Basecoat's look is not kept:
 *
 * - its destructive button is pale red with red text, a contrast of 4:1; text of this size
 *   needs 4.5:1. The button is filled with the same red instead, as shadcn/ui's was before.
 * - its link button is underlined under the pointer only; a text button is then hard to find.
 */
const variantClasses = {
    primary: undefined,
    default: undefined,
    danger: "bg-destructive text-white hover:bg-destructive/90 dark:bg-destructive/60 dark:hover:bg-destructive/50",
    text: "underline"
} as const;

export function Button(props: ButtonProps) {
    const {
        id,
        variant = "default",
        type = "button",
        name,
        value,
        form,
        formNoValidate,
        disabled,
        block = false,
        icon,
        tabIndex,
        autoFocus,
        className,
        data,
        onClick,
        children
    } = props;

    return (
        <button
            {...data}
            id={id}
            // oxlint-disable-next-line react/button-has-type -- one of the three values of the contract
            type={type}
            name={name}
            value={value}
            form={form}
            formNoValidate={formNoValidate}
            disabled={disabled}
            tabIndex={tabIndex}
            autoFocus={autoFocus}
            className={cx("btn", variantClasses[variant], block && "w-full", className)}
            data-variant={variants[variant]}
            aria-label={props["aria-label"]}
            aria-controls={props["aria-controls"]}
            onClick={onClick}
        >
            {icon !== undefined && <Icon name={icon} data-icon="inline-start" />}
            {children}
        </button>
    );
}

export function LinkButton(props: LinkButtonProps) {
    const { id, href, variant = "default", block = false, iconNode, tabIndex, children } = props;

    return (
        <a
            id={id}
            href={href}
            tabIndex={tabIndex}
            className={cx("btn", variantClasses[variant], block && "w-full")}
            data-variant={variants[variant]}
        >
            {iconNode}
            {children}
        </a>
    );
}

export function IconButton(props: IconButtonProps) {
    const { id, icon, tabIndex, onClick } = props;

    return (
        <button
            id={id}
            type="button"
            tabIndex={tabIndex}
            className="btn"
            data-variant="ghost"
            data-size="icon"
            aria-label={props["aria-label"]}
            aria-pressed={props["aria-pressed"]}
            onClick={onClick}
        >
            <Icon name={icon} />
        </button>
    );
}

/**
 * Basecoat's outline button, grown to hold two lines. (Its `item` would look the part, but
 * is made of headings and paragraphs, which a button must not contain.)
 */
export function ChoiceButton(props: ChoiceButtonProps) {
    const { id, type = "submit", name, value, icon, disabled, title, description, onClick } = props;

    return (
        <button
            id={id}
            // oxlint-disable-next-line react/button-has-type -- one of the two values of the contract
            type={type}
            name={name}
            value={value}
            disabled={disabled}
            className="btn h-auto w-full justify-start gap-3.5 px-4 py-3 text-start whitespace-normal"
            data-variant="outline"
            onClick={onClick}
        >
            {icon !== undefined && <Icon name={icon} className="size-6" />}
            <span className="flex min-w-0 flex-1 flex-col gap-0.5 wrap-anywhere">
                <span>{title}</span>
                {description !== undefined && (
                    <span className="text-muted-foreground font-normal">{description}</span>
                )}
            </span>
            <Icon name="chevronRight" className="text-muted-foreground rtl:rotate-180" />
        </button>
    );
}
