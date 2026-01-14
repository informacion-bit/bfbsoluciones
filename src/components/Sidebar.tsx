
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
    role: "admin" | "operator";
}

export function Sidebar({ role }: SidebarProps) {
    const pathname = usePathname();

    const adminLinks = [
        { href: "/dashboard/admin", label: "Vista General" },
        { href: "/dashboard/admin/users", label: "Usuarios" },
        { href: "/dashboard/admin/reports", label: "Reportes Auditables" },
        { href: "/dashboard/admin/settings", label: "Configuración" },
    ];

    const operatorLinks = [
        { href: "/dashboard/operator", label: "Mis Tareas" },
        { href: "/dashboard/operator/search", label: "Buscar Deudor" },
        { href: "/dashboard/operator/scripts", label: "Guiones" },
    ];

    const links = role === "admin" ? adminLinks : operatorLinks;

    return (
        <aside className="w-64 bg-gray-50 border-r border-gray-200 min-h-screen flex flex-col">
            <div className="p-6 border-b border-gray-200">
                <h2 className="text-xl font-bold tracking-tight">BFBSOLUCIONES</h2>
                <span className="text-xs font-semibold text-bfb-red uppercase tracking-wide">{role} WORKSPACE</span>
            </div>

            <nav className="flex-1 p-4">
                <ul className="space-y-1">
                    {links.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`block px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                            ? "bg-bfb-blue text-bfb-black"
                                            : "text-gray-600 hover:bg-gray-100 hover:text-black"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="p-4 border-t border-gray-200">
                <Link
                    href="/settings"
                    className="block px-4 py-2 text-sm text-gray-500 hover:text-black"
                >
                    Ajustes de Perfil
                </Link>
            </div>
        </aside>
    );
}
