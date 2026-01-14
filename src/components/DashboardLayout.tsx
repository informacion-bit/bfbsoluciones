
"use client";

import { useAuth } from "@/context/AuthContext";
import { Sidebar } from "@/components/Sidebar";

export function DashboardLayout({ children, role }: { children: React.ReactNode, role: "admin" | "operator" }) {
    const { user, logout } = useAuth();

    return (
        <div className="flex min-h-screen">
            <Sidebar role={role} />

            <div className="flex-1 flex flex-col">
                {/* Navbar */}
                <header className="h-16 border-b border-gray-200 flex items-center justify-between px-8 bg-white">
                    <h1 className="text-lg font-semibold text-gray-800">Panel de Control</h1>

                    <div className="flex items-center gap-4">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-black">{user?.displayName || user?.email}</p>
                            <p className="text-xs text-gray-500">{role.toUpperCase()}</p>
                        </div>
                        <button
                            onClick={() => logout()}
                            className="text-sm text-bfb-red hover:text-red-700 font-medium"
                        >
                            Salir
                        </button>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 p-8 bg-gray-50 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
