import type { ReactNode } from "react";

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    actions?: ReactNode;
}

/**
 * PageHeader — Molecule
 * Combines a heading, optional subtitle, and optional action slot.
 * Used at the top of section pages inside DashboardTemplate.
 * No API calls. No business logic.
 */
export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
    return (
        <div className="sm:col-span-2 xl:col-span-3 2xl:col-span-4 flex items-start justify-between gap-4 mb-2">
            <div>
                <h2 className="text-xl font-semibold text-neutral-100">{title}</h2>
                {subtitle && (
                    <p className="mt-0.5 text-sm text-neutral-400">{subtitle}</p>
                )}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
        </div>
    );
}
