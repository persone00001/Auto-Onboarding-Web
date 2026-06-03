import { CheckCircle2, AlertCircle, Clock, TrendingUp } from "lucide-react";

const onboardings = [
  { name: "La Trattoria di Marco", city: "Bruxelles", progress: 75, status: "En bonne voie" },
  { name: "Sakura Ramen House", city: "Anvers", progress: 92, status: "Revue finale" },
  { name: "Café du Coin", city: "Liège", progress: 40, status: "Docs en attente" },
  { name: "El Toro Steakhouse", city: "Gand", progress: 18, status: "Démarrage" },
];

export default function DashboardPreview() {
  return (
    <section id="dashboard" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Phase 07 · Pilotage
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Une tour de contrôle pour l'équipe OXO
          </h2>
          <p className="mt-4 text-slate-500">
            Visualisez chaque onboarding en un coup d'œil : avancement,
            blocages, documents manquants et priorités opérationnelles.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-emerald-100 bg-white p-1.5 shadow-2xl shadow-emerald-100/40">
          <div className="rounded-[14px] bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-emerald-500 to-green-600" />
                <div>
                  <div className="text-sm font-semibold text-slate-900">
                    OXO Intégration · Temps réel
                  </div>
                  <div className="text-[10px] uppercase tracking-wider text-slate-400">
                    {new Date().toLocaleDateString("fr-FR", {
                      weekday: "long",
                      day: "2-digit",
                      month: "short",
                    })}
                  </div>
                </div>
              </div>
              <div className="hidden gap-2 md:flex">
                {["Tous", "En cours", "Bloqués", "Terminés"].map((label, i) => (
                  <span
                    key={label}
                    className={`rounded-full px-3 py-1 text-xs ${
                      i === 1
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-slate-50 text-slate-500"
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-3 border-b border-slate-100 p-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  i: <TrendingUp className="h-4 w-4" />,
                  l: "Dossiers actifs",
                  v: "12",
                  c: "text-emerald-700",
                  bg: "bg-emerald-100",
                },
                {
                  i: <CheckCircle2 className="h-4 w-4" />,
                  l: "Terminés cette semaine",
                  v: "7",
                  c: "text-green-700",
                  bg: "bg-green-100",
                },
                {
                  i: <AlertCircle className="h-4 w-4" />,
                  l: "Bloqués / docs manquants",
                  v: "3",
                  c: "text-amber-700",
                  bg: "bg-amber-100",
                },
                {
                  i: <Clock className="h-4 w-4" />,
                  l: "Temps moyen de setup",
                  v: "9 min 24 s",
                  c: "text-teal-700",
                  bg: "bg-teal-100",
                },
              ].map((kpi) => (
                <div
                  key={kpi.l}
                  className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                >
                  <div className="flex items-center gap-2">
                    <span className={`flex h-7 w-7 items-center justify-center rounded-md ${kpi.bg} ${kpi.c}`}>
                      {kpi.i}
                    </span>
                    <span className="text-xs text-slate-500">{kpi.l}</span>
                  </div>
                  <div className="mt-3 text-2xl font-semibold text-slate-900">
                    {kpi.v}
                  </div>
                </div>
              ))}
            </div>

            <div className="grid gap-6 p-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-900">
                    Dossiers en cours
                  </h3>
                  <a href="#demo" className="text-xs text-emerald-600 hover:text-emerald-700">
                    Ouvrir la démo →
                  </a>
                </div>
                <div className="overflow-hidden rounded-xl border border-slate-200">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] uppercase tracking-wider text-slate-400">
                        <th className="px-4 py-3 font-medium">Restaurant</th>
                        <th className="px-4 py-3 font-medium">Ville</th>
                        <th className="px-4 py-3 font-medium">Avancement</th>
                        <th className="px-4 py-3 font-medium">Statut</th>
                      </tr>
                    </thead>
                    <tbody>
                      {onboardings.map((item) => (
                        <tr
                          key={item.name}
                          className="border-b border-slate-200 last:border-0 hover:bg-emerald-50/30"
                        >
                          <td className="px-4 py-3 font-medium text-slate-900">{item.name}</td>
                          <td className="px-4 py-3 text-slate-500">{item.city}</td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-100">
                                <div
                                  className={`h-full rounded-full ${
                                    item.progress >= 80
                                      ? "bg-green-500"
                                      : item.progress >= 50
                                        ? "bg-emerald-500"
                                        : "bg-amber-400"
                                  }`}
                                  style={{ width: `${item.progress}%` }}
                                />
                              </div>
                              <span className="font-mono text-xs text-slate-500">
                                {item.progress}%
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] ${
                                item.status === "Revue finale"
                                  ? "bg-green-100 text-green-700"
                                  : item.status === "Docs en attente"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-emerald-100 text-emerald-700"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                <h3 className="text-sm font-semibold text-slate-900">
                  Dossiers / semaine
                </h3>
                <p className="mt-1 text-xs text-slate-400">6 dernières semaines · Chart.js</p>
                <div className="mt-6 flex h-40 items-end gap-3">
                  {[40, 65, 50, 80, 70, 95].map((height, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t-md bg-gradient-to-t from-emerald-500/70 to-green-300/90"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-[10px] text-slate-400">S{i + 1}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500">
                  <span className="text-green-700">▲ 38%</span> par rapport à la période précédente
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
