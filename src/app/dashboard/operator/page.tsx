
"use client";

import { DashboardLayout } from "@/components/DashboardLayout";

export default function OperatorDashboard() {
    return (
        <DashboardLayout role="operator">
            <div className="border border-bfb-blue bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-blue-800 font-medium">👋 Hola Operador, tu objetivo de hoy: recuperar 10 compromisos.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm col-span-2">
                    <h3 className="text-lg font-bold mb-4">Próximos Compromisos</h3>
                    <div className="space-y-4">
                        {/* Mock Data */}
                        {[1, 2, 3].map(i => (
                            <div key={i} className="flex items-center justify-between p-3 border rounded hover:bg-gray-50">
                                <div>
                                    <p className="font-medium">Cliente #{1000 + i}</p>
                                    <p className="text-xs text-gray-500">Promesa: $500.00</p>
                                </div>
                                <button className="text-xs bg-bfb-black text-white px-3 py-1 rounded">Gestionar</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
}
