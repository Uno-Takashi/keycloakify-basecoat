import type { PageShellProps } from "../../src/login/ui-contract";

/**
 * The page around the card. Basecoat has no component for it; the layout is written with
 * Tailwind's utilities and the colours are Basecoat's tokens.
 */
export function PageShell(props: PageShellProps) {
    const { settings, brand, toolbar, children } = props;

    return (
        <div data-kc-page="" className="bg-background text-foreground flex min-h-dvh">
            <div className="flex min-w-0 flex-1 flex-col">
                {/* A landmark, so that the open language menu is not outside of all of them.
                    Without a language menu or a scheme switch there is nothing to announce. */}
                <header className="flex min-h-10 items-center justify-end gap-1 px-4 pt-3 empty:hidden print:hidden">
                    {toolbar}
                </header>
                <main className="m-auto w-full max-w-md px-4 pt-6 pb-16">
                    <div
                        id="kc-header-wrapper"
                        className="mb-6 text-center text-2xl leading-tight font-semibold wrap-anywhere [&_img]:inline-block [&_img]:max-h-16"
                    >
                        {brand}
                    </div>
                    {children}
                </main>
            </div>
            {settings.layout === "split" && settings.sideImageUrl !== undefined && (
                <div
                    data-kc-side-image=""
                    aria-hidden="true"
                    className="hidden flex-1 bg-cover bg-center lg:block print:hidden"
                    style={{ backgroundImage: `url(${JSON.stringify(settings.sideImageUrl)})` }}
                />
            )}
        </div>
    );
}
