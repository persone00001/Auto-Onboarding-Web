import LogoMark from "./LogoMark";

export default function Footer() {
  return (
    <footer className="relative border-t border-slate-200 px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-slate-500 md:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-200">
            <LogoMark className="h-5 w-5" />
          </div>
          <span>OXO · Démo d'automatisation de l'onboarding restaurant</span>
        </div>
        <div className="flex items-center gap-4">
          <span>Construit avec FastAPI · Odoo · OpenAI · React</span>
          <span className="hidden h-1 w-1 rounded-full bg-slate-300 md:block" />
          <span>© {new Date().getFullYear()} — proposition interne</span>
        </div>
      </div>
    </footer>
  );
}
