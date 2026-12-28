import { useId, useState } from "react";
import type {
    ChoiceInputProps,
    FieldProps,
    PasswordInputProps,
    SelectProps,
    TextareaProps,
    TextInputProps
} from "../../src/login/ui-contract";
import { cx } from "./classes";
import { Icon } from "./Icon";

/**
 * Basecoat's `field`: label, help, control and error stacked, red as a whole when invalid.
 *
 * The error is not a `role="alert"` as in Basecoat's example: it is on the page when the page
 * is loaded, and the contract asks for a polite live region.
 */
export function Field(props: FieldProps) {
    const {
        htmlFor,
        label,
        required = false,
        error,
        errorId,
        helpBefore,
        helpBeforeId,
        helpAfter,
        helpAfterId,
        hidden = false,
        children
    } = props;

    const labelId = useId();

    const hasError = error !== undefined && error !== null && error !== false;
    // Without a control to point at, the label names the group of controls.
    const isGroupLabel = label !== undefined && htmlFor === undefined;
    const LabelTag = isGroupLabel ? "span" : "label";

    return (
        <div
            // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- Basecoat's markup of a field
            role="group"
            className="field"
            data-invalid={hasError ? "" : undefined}
            aria-labelledby={isGroupLabel ? labelId : undefined}
            hidden={hidden}
        >
            {label !== undefined && (
                <LabelTag
                    id={isGroupLabel ? labelId : undefined}
                    className="label leading-snug"
                    htmlFor={htmlFor}
                >
                    <span>
                        {label}
                        {required && <span aria-hidden="true"> *</span>}
                    </span>
                </LabelTag>
            )}
            {helpBefore !== undefined && (
                <p id={helpBeforeId} aria-live="polite">
                    {helpBefore}
                </p>
            )}
            {children}
            {hasError && (
                <p id={errorId} className="text-destructive" aria-live="polite">
                    {error}
                </p>
            )}
            {helpAfter !== undefined && (
                <p id={helpAfterId} aria-live="polite">
                    {helpAfter}
                </p>
            )}
        </div>
    );
}

export function TextInput(props: TextInputProps) {
    const { invalid = false, data, type = "text", ...rest } = props;

    return (
        <input {...rest} {...data} type={type} className="input" aria-invalid={invalid ? true : undefined} />
    );
}

/** Basecoat's input group: the field and a small button share one frame. */
export function PasswordInput(props: PasswordInputProps) {
    const { invalid = false, data, showLabel, hideLabel, toggleTabIndex, ...rest } = props;

    const [isRevealed, setIsRevealed] = useState(false);

    return (
        <div className="input-group">
            <input
                {...rest}
                {...data}
                type={isRevealed ? "text" : "password"}
                aria-invalid={invalid ? true : undefined}
            />
            <button
                type="button"
                className="btn"
                data-variant="ghost"
                data-size="icon-xs"
                data-align="end"
                tabIndex={toggleTabIndex}
                aria-label={isRevealed ? hideLabel : showLabel}
                aria-controls={rest.id}
                aria-pressed={isRevealed}
                onClick={() => setIsRevealed(current => !current)}
            >
                <Icon name={isRevealed ? "eyeOff" : "eye"} />
            </button>
        </div>
    );
}

export function Textarea(props: TextareaProps) {
    const { invalid = false, data, ...rest } = props;

    return <textarea {...rest} {...data} className="textarea" aria-invalid={invalid ? true : undefined} />;
}

/**
 * Basecoat's native select: the browser posts its value, draws the list and handles the
 * keyboard. With `multiple` the browser draws a list box, which needs neither the fixed
 * height nor the arrow.
 */
export function Select(props: SelectProps) {
    const {
        id,
        name,
        options,
        multiple = false,
        value,
        allowEmpty = false,
        disabled,
        invalid = false,
        size,
        data,
        onChange,
        onBlur
    } = props;

    return (
        <select
            {...data}
            id={id}
            name={name}
            multiple={multiple}
            value={
                multiple ? (typeof value === "string" ? (value === "" ? [] : [value]) : value) : `${value}`
            }
            disabled={disabled}
            size={size}
            className={cx("select w-full", (multiple || (size ?? 1) > 1) && "h-auto bg-none py-1 pe-2.5")}
            aria-invalid={invalid ? true : undefined}
            aria-describedby={props["aria-describedby"]}
            onChange={event =>
                onChange(
                    multiple
                        ? [...event.target.selectedOptions].map(option => option.value)
                        : event.target.value
                )
            }
            onBlur={onBlur}
        >
            {allowEmpty && !multiple && (
                // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- the empty choice has no text in Keycloak either
                <option value="" />
            )}
            {options.map(option => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );
}

/**
 * Basecoat's checkbox or radio inside its label, as its documentation shows for a label
 * that is clicked together with the box.
 */
function ChoiceInput(props: ChoiceInputProps & { type: "checkbox" | "radio" }) {
    const { invalid = false, onChange, onBlur, children, ...rest } = props;

    return (
        <label className="label items-start leading-snug font-normal">
            <input
                {...rest}
                // Half of what a line of the label is taller than the box.
                className="input mt-0.5"
                aria-invalid={invalid ? true : undefined}
                onChange={event => onChange?.(event.target.checked)}
                onBlur={onBlur}
            />
            <span className={cx("min-w-0 wrap-anywhere", rest.disabled === true && "opacity-50")}>
                {children}
            </span>
        </label>
    );
}

export function Checkbox(props: ChoiceInputProps) {
    return <ChoiceInput {...props} type="checkbox" />;
}

/** A native radio: the browser keeps radios of one `name` in one group. */
export function Radio(props: ChoiceInputProps) {
    return <ChoiceInput {...props} type="radio" />;
}
