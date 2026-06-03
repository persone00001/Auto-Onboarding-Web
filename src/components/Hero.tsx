import { ArrowRight, Zap, Bot, Database } from "lucide-react";

export default function Hero() {
  return (
    <section id="top" className="relative px-6 pt-20 pb-28 md:pt-28 md:pb-36">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Démo projet · OXO Engineering
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-[68px] lg:leading-[1.05]">
              Automatisation IA <br />
              <span className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-500 bg-clip-text text-transparent">
                de l'onboarding restaurant
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Remplacer le fichier Excel de kickoff par un portail intelligent qui
              collecte les données, extrait automatiquement les informations des
              documents, valide les éléments manquants et configure Odoo — POS,
              RH, site web et comptabilité — en quelques minutes.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#demo"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:shadow-emerald-300"
              >
                Tester la démo
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
              <a
                href="#phases"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50"
              >
                Voir les 8 phases
              </a>
            </div>

            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
              {[
                { k: "-85%", v: "de travail manuel" },
                { k: "×10", v: "plus rapide à déployer" },
                { k: "100%", v: "compatible Odoo" },
              ].map((s) => (
                <div key={s.k}>
                  <div className="text-2xl font-semibold text-slate-900 md:text-3xl">
                    {s.k}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 md:text-sm">
                    {s.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-emerald-200/60 via-green-100/40 to-transparent blur-2xl" />
            <div className="relative rounded-2xl border border-emerald-100 bg-white p-1 shadow-2xl shadow-emerald-100/60">
              <div className="rounded-[14px] border border-slate-100 bg-white p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-red-300" />
                    <div className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-slate-400">
                    dossier · #OXO-2087
                  </div>
                </div>

                <div className="mt-6">
                  <div className="text-xs text-slate-500">Client</div>
                  <div className="mt-1 text-lg font-semibold text-slate-900">
                    La Trattoria di Marco
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Avancement</span>
                    <span className="font-mono text-emerald-600">75%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-green-500 to-teal-400"
                      style={{ width: "75%" }}
                    />
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm">
                  {[
                    { ok: true, t: "Contrat signé et analysé par l'IA" },
                    { ok: true, t: "TVA et informations légales extraites" },
                    { ok: true, t: "POS configuré · 24 tables" },
                    { ok: false, t: "En attente des contrats employés" },
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] ${
                          item.ok
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {item.ok ? "✓" : "!"}
                      </span>
                      <span className={item.ok ? "text-slate-700" : "text-amber-800"}>
                        {item.t}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                  {[
                    { i: <Bot className="h-3 w-3" />, t: "OpenAI" },
                    { i: <Zap className="h-3 w-3" />, t: "FastAPI" },
                    { i: <Database className="h-3 w-3" />, t: "Odoo" },
                  ].map((pill) => (
                    <span
                      key={pill.t}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-600"
                    >
                      {pill.i}
                      {pill.t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-xl border border-emerald-100 bg-white p-4 shadow-xl shadow-emerald-100/70 md:block">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                  <Zap className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">Temps de setup</div>
                  <div className="text-sm font-semibold text-slate-900">
                    7 min · automatisé
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
