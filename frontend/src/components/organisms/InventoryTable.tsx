import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/mockData";

interface InventoryTableProps {
    items: Product[];
    loading?: boolean;
}

export default function InventoryTable({ items, loading }: InventoryTableProps) {
    if (loading) {
        return <Card className="h-64 animate-pulse border-neutral-800 bg-neutral-900" />;
    }

    const finished = items.filter(i => i.category === "Finished");
    const raw = items.filter(i => i.category === "Raw");

    return (
        <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm gap-0 overflow-hidden">
            <CardHeader className="border-b border-neutral-800 bg-neutral-900/50 pb-4">
                <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                    Inventory & Shelf Life Overview
                </CardDescription>
                <CardTitle className="mt-1 text-xl font-bold tracking-tight text-neutral-100">
                    Live Stock Status
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-neutral-400">
                        <thead className="bg-neutral-900/20 text-xs uppercase text-neutral-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Item & SKU</th>
                                <th className="px-6 py-3 font-medium">Current Stock</th>
                                <th className="px-6 py-3 font-medium">Days to Expiry</th>
                                <th className="px-6 py-3 font-medium">Status</th>
                                <th className="px-6 py-3 text-right font-medium">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800/60">
                            {/* Finished Goods Section */}
                            <tr className="bg-neutral-900/40">
                                <td colSpan={5} className="px-6 py-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                                    Finished Products
                                </td>
                            </tr>
                            {finished.map((item) => <ItemRow key={item.sku} item={item} />)}

                            {/* Raw Materials Section */}
                            <tr className="bg-neutral-900/40">
                                <td colSpan={5} className="px-6 py-2 text-xs font-semibold tracking-wider text-neutral-500 uppercase">
                                    Raw Materials
                                </td>
                            </tr>
                            {raw.map((item) => <ItemRow key={item.sku} item={item} />)}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}

function ItemRow({ item }: { item: Product }) {
    return (
        <tr className="hover:bg-neutral-800/20 transition-colors">
            <td className="px-6 py-4">
                <div className="font-semibold text-neutral-200">{item.name}</div>
                <div className="text-xs text-neutral-500 mt-0.5">{item.sku}</div>
            </td>
            <td className="px-6 py-4">
                <div className="flex flex-col gap-1.5">
                    <span className="font-medium tabular-nums text-neutral-300">
                        {item.stock.toLocaleString()} units
                    </span>
                    <StockBar stock={item.stock} isRaw={item.category === "Raw"} />
                </div>
            </td>
            <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                    <span className="text-lg">{getExpiryEmoji(item.expiryDays)}</span>
                    <span className="font-medium tabular-nums">{item.expiryDays}</span>
                </div>
            </td>
            <td className="px-6 py-4">
                <StatusBadge status={item.status} />
            </td>
            <td className="px-6 py-4 text-right">
                <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors rounded-md hover:bg-indigo-500/10 px-3 py-1.5">
                    {item.category === "Raw" ? "Reorder" : "Promote"}
                </button>
            </td>
        </tr>
    );
}

function StockBar({ stock, isRaw }: { stock: number; isRaw: boolean }) {
    // Arbitrary max capacity for visual scaling
    const max = isRaw ? 5000 : 6000;
    const pct = Math.min((stock / max) * 100, 100);
    return (
        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-neutral-800">
            <div
                className={`h-full rounded-full ${stock < 500 ? "bg-red-500" : stock < 1500 ? "bg-amber-400" : "bg-emerald-500"}`}
                style={{ width: `${pct}%` }}
            />
        </div>
    );
}

function getExpiryEmoji(days: number): string {
    if (days < 5) return "🔴";
    if (days <= 10) return "🟡";
    return "🟢";
}

function StatusBadge({ status }: { status: string }) {
    if (status === "Good") {
        return <Badge className="bg-emerald-500/10 text-emerald-400 font-medium">Safe</Badge>;
    }
    if (status === "Warning") {
        return <Badge className="bg-amber-500/10 text-amber-400 font-medium">Monitor</Badge>;
    }
    return <Badge className="bg-red-500/10 text-red-500 font-medium">Critical</Badge>;
}
