import {
    Card,
    CardContent,
    CardHeader,
    CardDescription,
    CardTitle,
} from "@/components/ui/card";
import { Supplier } from "@/lib/mockData";

interface SupplierTableProps {
    suppliers: Supplier[];
    loading?: boolean;
}

export default function SupplierTable({ suppliers, loading }: SupplierTableProps) {
    if (loading) {
        return <Card className="h-64 animate-pulse border-neutral-800 bg-neutral-900" />;
    }

    return (
        <Card className="rounded-2xl border-neutral-800 bg-neutral-900 shadow-sm gap-0 overflow-hidden">
            <CardHeader className="border-b border-neutral-800 bg-neutral-900/50 pb-4">
                <CardDescription className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
                    Active Regional Roster
                </CardDescription>
                <CardTitle className="mt-1 text-xl font-bold tracking-tight text-neutral-100">
                    Trusted Suppliers
                </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-neutral-400">
                        <thead className="bg-neutral-900/20 text-xs uppercase text-neutral-500">
                            <tr>
                                <th className="px-6 py-3 font-medium">Partner</th>
                                <th className="px-6 py-3 font-medium">Region</th>
                                <th className="px-6 py-3 font-medium">Cold Chain Temp</th>
                                <th className="px-6 py-3 font-medium">Live Conditions</th>
                                <th className="px-6 py-3 font-medium text-center">Track Record</th>
                                <th className="px-6 py-3 font-medium text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-800/60">
                            {suppliers.map((sup) => (
                                <tr key={sup.id} className="hover:bg-neutral-800/20 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-semibold text-neutral-200 flex items-center gap-2">
                                            <span className="text-lg" title={sup.country}>{sup.flag}</span>
                                            {sup.name}
                                        </div>
                                        <div className="text-xs text-neutral-500 mt-0.5">{sup.id}</div>
                                    </td>
                                    <td className="px-6 py-4 text-neutral-300">
                                        {sup.region}, {sup.country}
                                    </td>
                                    <td className="px-6 py-4 font-medium tabular-nums text-sky-400">
                                        {sup.temp}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            {sup.weather}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col items-center gap-1.5">
                                            <span className={`font-semibold tabular-nums ${sup.reliability > 80 ? "text-emerald-400" : sup.reliability > 70 ? "text-amber-400" : "text-red-400"}`}>
                                                {sup.reliability}%
                                            </span>
                                            <div className="h-1.5 w-16 overflow-hidden rounded-full bg-neutral-800">
                                                <div
                                                    className={`h-full rounded-full ${sup.reliability > 80 ? "bg-emerald-500" : sup.reliability > 70 ? "bg-amber-400" : "bg-red-500"}`}
                                                    style={{ width: `${sup.reliability}%` }}
                                                />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors rounded-md hover:bg-indigo-500/10 px-3 py-1.5">
                                            Set as Primary
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
}
