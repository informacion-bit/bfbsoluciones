
"use client";

import { DashboardLayout } from "@/components/DashboardLayout";

export default function AdminDashboard() {
    return (
        <DashboardLayout role="admin">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {/* Stat Cards */}
                {[
                    { label: "Usuarios Activos", value: "12" },
                    { label: "Alertas de Seguridad", value: "0" },
                    { label: "Auditoría", value: "Verified" },
                    { label: "Sistema", value: "Operativo" },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                        <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
                        <p className="text-3xl font-bold mt-2 text-bfb-black">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold mb-4">Zona de Administración</h3>
                <p className="text-gray-600">Bienvenido al panel maestro. Aquí podrá gestionar roles, ver logs de auditoría bancaria y configurar parámetros de Cloud SQL.</p>
            </div>
        </DashboardLayout>
    );
}
