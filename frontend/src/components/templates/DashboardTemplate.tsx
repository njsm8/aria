import type { ReactNode } from "react";

// ── Prop types ────────────────────────────────────────────────────────────────

interface DashboardTemplateProps {
    /** Page title rendered in the header bar */
    title: string;
    /** Optional subtitle or description line beneath the title */
    subtitle?: string;
    /** Optional slot for header actions (buttons, toggles, etc.) */
    headerActions?: ReactNode;
    /** Main content — typically a collection of card organisms */
    children: ReactNode;
}

// ── Template ──────────────────────────────────────────────────────────────────

/**
 * DashboardTemplate
 *
 * Atomic Design: Template layer — layout only.
 * Provides the full-page shell: header bar + responsive content grid.
 * Accepts children and passes them into the grid — no data, no business logic.
 */
export default function DashboardTemplate({
    title,
    subtitle,
    headerActions,
    children,
}: DashboardTemplateProps) {
    return (
        <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans">

            {/* ── Top navigation bar ─────────────────────────────────────────── */}
            <header className="sticky top-0 z-30 border-b border-neutral-800 bg-neutral-950/90 backdrop-blur-sm">
                <div className="mx-auto max-w-screen-2xl px-6 py-4 flex items-center justify-between gap-4">

                    {/* Brand + page title */}
                    <div className="flex items-center gap-3">
                        {/* Accent dot — single visual anchor */}
                        <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-500 ring-2 ring-indigo-500/30" />
                        <span className="text-sm font-semibold tracking-widest uppercase text-neutral-400">
                            SMART-SCM
                        </span>
                    </div>

                    {/* Optional header action slot */}
                    {headerActions && (
                        <div className="flex items-center gap-3">{headerActions}</div>
                    )}
                </div>
            </header>

            {/* ── Page body ──────────────────────────────────────────────────── */}
            <main className="mx-auto max-w-screen-2xl px-6 py-10">

                {/* Page heading */}
                <section className="mb-8">
                    <h1 className="text-3xl font-bold tracking-tight text-neutral-50">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="mt-1.5 text-sm text-neutral-400">{subtitle}</p>
                    )}
                    {/* Thin accent underline beneath heading */}
                    <div className="mt-4 h-px w-16 rounded-full bg-indigo-500/60" />
                </section>

                {/* Responsive card grid — children slot */}
                <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                    {children}
                </section>
            </main>
        </div>
    );
}

// ── Card primitive ────────────────────────────────────────────────────────────

/**
 * DashboardCard
 *
 * Reusable card shell used inside DashboardTemplate's grid.
 * Follows the rounded-2xl + shadow-sm rule from the UI style guide.
 * Layout only — no data logic.
 */
interface DashboardCardProps {
    /** Optional label displayed as a small eyebrow above the card content */
    label?: string;
    children: ReactNode;
    /** Span the card across 2 columns on xl+ screens */
    wide?: boolean;
}

export function DashboardCard({ label, children, wide = false }: DashboardCardProps) {
    return (
        <div
            className={[
                "flex flex-col gap-3 rounded-2xl border border-neutral-800",
                "bg-neutral-900 p-6 shadow-sm transition-shadow duration-200",
                "hover:shadow-indigo-950/40 hover:shadow-lg",
                wide ? "sm:col-span-2" : "",
            ]
                .filter(Boolean)
                .join(" ")}
        >
            {label && (
                <span className="text-xs font-semibold uppercase tracking-widest text-indigo-400">
                    {label}
                </span>
            )}
            {children}
        </div>
    );
}
