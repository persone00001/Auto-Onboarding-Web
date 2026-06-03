import {
  FileSignature,
  Send,
  ClipboardList,
  Upload,
  Brain,
  ShieldCheck,
  Code2,
  Boxes,
  Settings2,
  LayoutDashboard,
  LifeBuoy,
} from "lucide-react";

const steps = [
  { icon: FileSignature, label: "Le client signe le contrat" },
  { icon: Send, label: "L'onboarding démarre automatiquement" },
  { icon: ClipboardList, label: "Le formulaire intelligent est envoyé" },
  { icon: Upload, label: "Les documents sont chargés" },
  { icon: Brain, label: "L'IA extrait les informations" },
  { icon: ShieldCheck, label: "Le moteur de validation contrôle les données" },
  { icon: Code2, label: "L'API Python traite le dossier" },
  { icon: Boxes, label: "Synchronisation avec Odoo" },
  { icon: Settings2, label: "POS · RH · Site web · Comptabilité" },
  { icon: LayoutDashboard, label: "Tableau de bord pour l'équipe OXO" },
  { icon: LifeBuoy, label: "Support + assistant IA" },
];

export default function Workflow() {
  return (
    <section id="workflow" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Flux complet
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Une seule signature déclenche toute la chaîne
          </h2>
          <p className="mt-4 text-slate-500">
            De la signature électronique au restaurant prêt dans Odoo : chaque
            étape est automatisée, traçable et observable.
          </p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-emerald-300 to-transparent lg:block" />

          <div className="grid gap-3 lg:grid-cols-2 lg:gap-y-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const leftSide = i % 2 === 0;
              return (
                <div
                  key={i}
                  className={`group relative flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50/40 ${
                    leftSide ? "lg:justify-end lg:pr-12 lg:text-right" : "lg:col-start-2 lg:pl-12"
                  }`}
                >
                  <span
                    className={`absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 border-white bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.18)] lg:block ${
                      leftSide ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
                    }`}
                  />

                  {leftSide && (
                    <span className="hidden font-mono text-xs text-slate-400 lg:inline">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}

                  <div className={`flex items-center gap-3 ${leftSide ? "lg:flex-row-reverse" : ""}`}>
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-100 to-green-100 text-emerald-700 ring-1 ring-inset ring-emerald-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{step.label}</span>
                  </div>

                  {!leftSide && (
                    <span className="hidden font-mono text-xs text-slate-400 lg:ml-auto lg:inline">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
