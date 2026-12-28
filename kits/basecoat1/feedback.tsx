import { CircleAlert, CircleCheck, Info, LoaderCircle, TriangleAlert } from "lucide-react";
import type { AlertProps, SpinnerProps } from "../../src/login/ui-contract";

const toneIcons = { success: CircleCheck, info: Info, warning: TriangleAlert, error: CircleAlert } as const;

/**
 * Basecoat's alert knows two looks: the default one and `destructive`, used for errors.
 * The other tones differ by their icon.
 */
export function Alert(props: AlertProps) {
    const { id, tone, title, children } = props;

    const ToneIcon = toneIcons[tone];

    return (
        <div
            id={id}
            role="alert"
            className="alert"
            data-variant={tone === "error" ? "destructive" : undefined}
        >
            <ToneIcon aria-hidden />
            {/* Without a title the message is the title: Basecoat draws the text under a
                title in the muted colour, too faint for the only text of an alert. */}
            <div data-title="" className="wrap-anywhere">
                {title ?? children}
            </div>
            {title !== undefined && <div className="wrap-anywhere">{children}</div>}
        </div>
    );
}

/** Basecoat's spinner is Lucide's `loader-circle`, turning. */
export function Spinner(props: SpinnerProps) {
    const { label } = props;

    return (
        <output aria-label={label} className="flex justify-center">
            <LoaderCircle aria-hidden className="text-muted-foreground size-6 animate-spin" />
        </output>
    );
}
