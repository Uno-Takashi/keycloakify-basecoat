import {
    Building2,
    Check,
    ChevronRight,
    Copy,
    Download,
    ExternalLink,
    Eye,
    EyeOff,
    Globe,
    KeyRound,
    Laptop,
    Lock,
    Mail,
    Moon,
    Printer,
    RotateCcw,
    ShieldCheck,
    Smartphone,
    Sun,
    User,
    X
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { IconName, IconProps } from "../../src/login/ui-contract";
import { cx } from "./classes";

const icons: Record<IconName, LucideIcon> = {
    check: Check,
    chevronRight: ChevronRight,
    close: X,
    copy: Copy,
    device: Laptop,
    download: Download,
    external: ExternalLink,
    eye: Eye,
    eyeOff: EyeOff,
    globe: Globe,
    key: KeyRound,
    lock: Lock,
    mail: Mail,
    moon: Moon,
    organization: Building2,
    phone: Smartphone,
    print: Printer,
    restart: RotateCcw,
    shield: ShieldCheck,
    sun: Sun,
    user: User
};

/**
 * Icons are decoration: the text or the accessible name beside them carries the meaning.
 *
 * Tailwind's reset makes every `svg` a block; an icon stands in a line of text. Inside a
 * button Basecoat sets the size, so a size asked for is written as a style, which wins.
 */
export function Icon(props: IconProps & { className?: string; "data-icon"?: "inline-start" | "inline-end" }) {
    const { name, size, className } = props;

    const LucideIcon = icons[name];

    return (
        <LucideIcon
            aria-hidden
            size="1em"
            data-icon={props["data-icon"]}
            className={cx("inline-block shrink-0 align-[-0.125em]", className)}
            style={size === undefined ? undefined : { width: size, height: size }}
        />
    );
}
