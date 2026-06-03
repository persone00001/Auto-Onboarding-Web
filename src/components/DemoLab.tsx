import { useState } from "react";
import {
  Play,
  RotateCcw,
  Wand2,
  Building2,
  Users,
  Receipt,
  UtensilsCrossed,
  Globe,
  FileSignature,
  ClipboardList,
  Brain,
  ShieldCheck,
  Boxes,
  CheckCircle2,
  AlertTriangle,
  ChevronRight,
} from "lucide-react";

type DemoState = {
  restaurant: string;
  city: string;
  employees: number;
  hasVat: boolean;
  hasMenu: boolean;
  hasContracts: boolean;
  reservations: boolean;
  website: boolean;
};

const initialState: DemoState = {
  restaurant: "Le Bistrot OXO",
  city: "Bruxelles",
  employees: 12,
  hasVat: true,
  hasMenu: true,
  hasContracts: false,
  reservations: true,
  website: true,
};

const perfectState: DemoState = {
  restaurant: "Le Bistrot OXO",
  city: "Bruxelles",
  employees: 12,
  hasVat: true,
  hasMenu: true,
  hasContracts: true,
  reservations: true,
  website: true,
};

const blockedState: DemoState = {
  restaurant: "Chez Auguste",
  city: "Lyon",
  employees: 0,
  hasVat: false,
  hasMenu: true,
  hasContracts: false,
  reservations: false,
  website: false,
};

const steps = [
  {
    title: "Signature",
    description: "Webhook déclenché après signature du contrat.",
    icon: FileSignature,
  },
  {
    title: "Portail",
    description: "Le client complète le formulaire intelligent.",
    icon: ClipboardList,
  },
  {
    title: "Extraction IA",
    description: "L'IA lit les documents et structure les données.",
    icon: Brain,
  },
  {
    title: "Validation",
    description: "Les règles métier détectent les éléments manquants.",
    icon: ShieldCheck,
  },
  {
    title: "Odoo",
    description: "Les modules sont provisionnés automatiquement.",
    icon: Boxes,
  },
];

const cities = ["Bruxelles", "Paris", "Lyon", "Liège", "Anvers", "Marseille"];

export default function DemoLab() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<DemoState>(initialState);

  const completionItems = [
    data.restaurant.trim().length > 0,
    data.city.trim().length > 0,
    data.employees > 0,
    data.hasVat,
    data.hasMenu,
    data.hasContracts,
    data.reservations,
    data.website,
  ];

  const completion = Math.round(
    (completionItems.filter(Boolean).length / completionItems.length) * 100,
  );
  const progress = Math.min(
    100,
    Math.round((step / (steps.length - 1)) * 58 + completion * 0.42),
  );
  const confidence = Math.min(
    98,
    64 +
      (data.hasVat ? 10 : 0) +
      (data.hasMenu ? 8 : 0) +
      (data.hasContracts ? 10 : 0) +
      (data.employees > 0 ? 4 : 0),
  );

  const issues = [
    !data.hasVat ? "Numéro de TVA manquant" : null,
    !data.hasContracts ? "Contrats employés manquants" : null,
    !data.hasMenu ? "Menu non importé" : null,
    data.employees === 0 ? "Nombre d'employés invalide" : null,
  ].filter(Boolean) as string[];

  const extracted = [
    {
      icon: Building2,
      label: "Restaurant",
      value: data.restaurant || "Non renseigné",
      ok: Boolean(data.restaurant),
    },
    {
      icon: Receipt,
      label: "TVA",
      value: data.hasVat ? "BE 0123.456.789" : "Non détectée",
      ok: data.hasVat,
    },
    {
      icon: Users,
      label: "Employés",
      value: String(data.employees),
      ok: data.employees > 0,
    },
    {
      icon: UtensilsCrossed,
      label: "Menu",
      value: data.hasMenu ? "24 articles détectés" : "Aucun fichier",
      ok: data.hasMenu,
    },
    {
      icon: Globe,
      label: "Site web",
      value: data.website ? "Activable automatiquement" : "Non demandé",
      ok: data.website,
    },
  ];

  const modules = [
    { name: "CRM", ready: step >= 1 },
    { name: "POS", ready: step >= 4 && data.hasMenu },
    { name: "RH", ready: step >= 4 && data.hasContracts && data.employees > 0 },
    { name: "Comptabilité", ready: step >= 4 && data.hasVat },
    { name: "Site web", ready: step >= 4 && data.website },
    { name: "Réservations", ready: step >= 4 && data.reservations },
  ];

  const logs = [
    `Contrat signé : dossier ${data.restaurant || "Nouveau client"} créé automatiquement dans Odoo CRM.`,
    `Portail envoyé : lien JWT généré pour ${data.city}.`,
    `Extraction IA : ${data.employees} employé(s) détecté(s), score de confiance ${confidence}%.`,
    issues.length === 0
      ? "Validation terminée : aucune anomalie bloquante détectée."
      : `Validation terminée : ${issues.length} anomalie(s) à corriger.`,
    `Synchronisation Odoo : ${modules.filter((module) => module.ready).length}/${modules.length} modules prêts au déploiement.`,
  ];

  function nextStep() {
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function prevStep() {
    setStep((current) => Math.max(current - 1, 0));
  }

  function resetDemo() {
    setData(initialState);
    setStep(1);
  }

  return (
    <section id="demo" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Démo interactive
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-5xl">
            Un prototype que vous pouvez tester en direct
          </h2>
          <p className="mt-4 text-lg text-slate-500">
            Modifiez les données, simulez un dossier complet ou un dossier bloqué,
            puis faites avancer l'onboarding étape par étape pour montrer au boss
            comment l'automatisation fonctionne.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => {
              setData(perfectState);
              setStep(steps.length - 1);
            }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:shadow-emerald-300"
          >
            <Play className="h-4 w-4" />
            Scénario complet
          </button>
          <button
            onClick={() => {
              setData(blockedState);
              setStep(3);
            }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-700 transition hover:bg-amber-100"
          >
            <AlertTriangle className="h-4 w-4" />
            Scénario bloqué
          </button>
          <button
            onClick={resetDemo}
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50"
          >
            <RotateCcw className="h-4 w-4" />
            Réinitialiser
          </button>
        </div>

        <div className="mt-14 grid gap-6 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <div className="rounded-2xl border border-emerald-100 bg-white p-1 shadow-2xl shadow-emerald-100/40">
              <div className="rounded-[14px] bg-white p-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-emerald-600">
                      Bac à sable
                    </div>
                    <div className="mt-1 text-lg font-semibold text-slate-900">
                      Paramètres du restaurant
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] text-emerald-700">
                    Avancement {progress}%
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Nom du restaurant
                    </label>
                    <input
                      value={data.restaurant}
                      onChange={(e) =>
                        setData((current) => ({ ...current, restaurant: e.target.value }))
                      }
                      className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
                      placeholder="Ex. La Maison OXO"
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Ville
                      </label>
                      <select
                        value={data.city}
                        onChange={(e) =>
                          setData((current) => ({ ...current, city: e.target.value }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 focus:border-emerald-400 focus:outline-none"
                      >
                        {cities.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Nombre d'employés
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={data.employees}
                        onChange={(e) =>
                          setData((current) => ({
                            ...current,
                            employees: Number(e.target.value || 0),
                          }))
                        }
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      {
                        key: "hasVat",
                        label: "Document TVA chargé",
                        value: data.hasVat,
                      },
                      {
                        key: "hasMenu",
                        label: "Menu importé",
                        value: data.hasMenu,
                      },
                      {
                        key: "hasContracts",
                        label: "Contrats employés chargés",
                        value: data.hasContracts,
                      },
                      {
                        key: "website",
                        label: "Site web à générer",
                        value: data.website,
                      },
                      {
                        key: "reservations",
                        label: "Réservations activées",
                        value: data.reservations,
                      },
                    ].map((item) => (
                      <label
                        key={item.key}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-700"
                      >
                        <span>{item.label}</span>
                        <input
                          type="checkbox"
                          checked={item.value}
                          onChange={(e) =>
                            setData((current) => ({
                              ...current,
                              [item.key]: e.target.checked,
                            }))
                          }
                          className="h-4 w-4 accent-emerald-600"
                        />
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-5">
                  <div className="mb-4 flex items-center justify-between text-xs text-slate-500">
                    <span>Progression du flux</span>
                    <span className="font-mono text-emerald-600">{progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-green-500 to-teal-400"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-6 grid gap-2 sm:grid-cols-2">
                  <button
                    onClick={prevStep}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    Étape précédente
                  </button>
                  <button
                    onClick={nextStep}
                    className="rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-200 transition hover:shadow-emerald-300"
                  >
                    Étape suivante
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="xl:col-span-7">
            <div className="rounded-2xl border border-emerald-100 bg-white p-1 shadow-2xl shadow-emerald-100/40">
              <div className="rounded-[14px] bg-white p-6">
                <div className="flex flex-col gap-4 border-b border-slate-100 pb-5 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-emerald-600">
                      Démo opérationnelle
                    </div>
                    <h3 className="mt-1 text-2xl font-semibold text-slate-900">
                      {data.restaurant}
                    </h3>
                    <p className="mt-2 text-sm text-slate-500">
                      Visualisation en temps réel du processus OXO, de la signature
                      client jusqu'au provisioning dans Odoo.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                    Score IA <span className="font-semibold text-slate-900">{confidence}%</span>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-5">
                  {steps.map((item, index) => {
                    const Icon = item.icon;
                    const active = index === step;
                    const done = index < step;
                    return (
                      <button
                        key={item.title}
                        onClick={() => setStep(index)}
                        className={`rounded-xl border p-4 text-left transition ${
                          active
                            ? "border-emerald-300 bg-emerald-50"
                            : done
                              ? "border-green-200 bg-green-50"
                              : "border-slate-200 bg-white hover:border-emerald-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                              active
                                ? "bg-gradient-to-br from-emerald-500 to-green-600 text-white"
                                : done
                                  ? "bg-green-100 text-green-700"
                                  : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          {done ? (
                            <CheckCircle2 className="h-4 w-4 text-green-700" />
                          ) : (
                            <span className="font-mono text-xs text-slate-400">
                              0{index + 1}
                            </span>
                          )}
                        </div>
                        <div className="mt-3 text-sm font-semibold text-slate-900">
                          {item.title}
                        </div>
                        <div className="mt-1 text-xs leading-relaxed text-slate-500">
                          {item.description}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 grid gap-6 lg:grid-cols-2">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Wand2 className="h-4 w-4 text-emerald-600" />
                      Extraction IA
                    </div>
                    <div className="mt-4 space-y-3">
                      {extracted.map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className="flex items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white px-3 py-3"
                          >
                            <div className="flex items-center gap-3">
                              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                                <Icon className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="text-xs uppercase tracking-wider text-slate-400">
                                  {item.label}
                                </div>
                                <div className="text-sm text-slate-700">{item.value}</div>
                              </div>
                            </div>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] ${
                                item.ok
                                  ? "bg-green-100 text-green-700"
                                  : "bg-amber-100 text-amber-700"
                              }`}
                            >
                              {item.ok ? "OK" : "À vérifier"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      {issues.length === 0 ? (
                        <CheckCircle2 className="h-4 w-4 text-green-700" />
                      ) : (
                        <AlertTriangle className="h-4 w-4 text-amber-700" />
                      )}
                      Validation métier
                    </div>
                    <div className="mt-4 space-y-3">
                      {issues.length === 0 ? (
                        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-4 text-sm text-green-700">
                          Tous les contrôles sont validés. Le dossier peut être
                          synchronisé automatiquement dans Odoo.
                        </div>
                      ) : (
                        issues.map((issue) => (
                          <div
                            key={issue}
                            className="flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700"
                          >
                            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                            {issue}
                          </div>
                        ))
                      )}
                    </div>

                    <div className="mt-5 border-t border-slate-200 pt-4">
                      <div className="text-xs uppercase tracking-[0.2em] text-slate-400">
                        Modules Odoo prêts
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {modules.map((module) => (
                          <span
                            key={module.name}
                            className={`rounded-full px-3 py-1 text-xs ${
                              module.ready
                                ? "bg-green-100 text-green-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            {module.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">
                        Journal d'automatisation
                      </div>
                      <div className="mt-1 text-xs text-slate-400">
                        Ce panneau est parfait pour raconter la démo oralement.
                      </div>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] text-slate-600">
                      Étape active : {steps[step].title}
                    </span>
                  </div>

                  <div className="mt-5 space-y-3">
                    {logs.slice(0, step + 1).map((log, index) => (
                      <div key={log} className="flex items-start gap-3">
                        <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-semibold text-emerald-700">
                          {index + 1}
                        </div>
                        <div className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
                          {log}
                        </div>
                        {index < step && <ChevronRight className="mt-1 h-4 w-4 text-slate-300" />}
                      </div>
                    ))}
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
