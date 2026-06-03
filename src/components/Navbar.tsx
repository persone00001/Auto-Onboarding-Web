import LogoMark from "./LogoMark";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-200">
            <LogoMark className="h-6 w-6" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-base font-semibold tracking-tight text-slate-900">OXO</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-emerald-700/80">
              Intégration IA
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
          <a href="#demo" className="transition hover:text-slate-900">
            Démo
          </a>
          <a href="#workflow" className="transition hover:text-slate-900">
            Flux
          </a>
          <a href="#phases" className="transition hover:text-slate-900">
            Phases
          </a>
          <a href="#dashboard" className="transition hover:text-slate-900">
            Pilotage
          </a>
          <a href="#stack" className="transition hover:text-slate-900">
            Technologies
          </a>
          <a href="#assistant" className="transition hover:text-slate-900">
            Assistant
          </a>
        </nav>

        <a
          href="#demo"
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-emerald-200 transition hover:shadow-emerald-300"
        >
          Tester la démo
        </a>
      </div>
    </header>
  );
}
