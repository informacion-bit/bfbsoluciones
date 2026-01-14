import { LoginButton } from "@/components/LoginButton";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 gap-8">
      <main className="flex flex-col gap-4 items-center text-center">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
          BFBSOLUCIONES <span className="text-bfb-red">CRM</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-md">
          Plataforma de gestión de cobranzas. Acceso restringido a personal autorizado.
        </p>

        <div className="flex gap-4 mt-8 flex-col items-center">
          <LoginButton />

          <button className="text-sm text-gray-500 hover:text-bfb-blue-dark transition-colors">
            Ver Documentación Pública
          </button>
        </div>
      </main>

      <footer className="mt-16 text-sm text-gray-400">
        &copy; 2026 BFBSOLUCIONES. Sistema Auditado.
      </footer>
    </div>
  );
}
