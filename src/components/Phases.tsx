import { useState } from "react";
import {
  PenTool,
  LayoutGrid,
  ScanText,
  ShieldCheck,
  Plug,
  Wrench,
  BarChart3,
  MessagesSquare,
  ChevronRight,
} from "lucide-react";

type Phase = {
  n: string;
  title: string;
  icon: any;
  color: string;
  summary: string;
  bullets: { label: string; items: string[] }[];
  code?: string;
};

const phases: Phase[] = [
  {
    n: "01",
    title: "Signature client",
    icon: PenTool,
    color: "from-emerald-500 to-green-500",
    summary:
      "Le contrat signé dans Odoo CRM déclenche immédiatement le workflow d'intégration via webhook.",
    bullets: [
      {
        label: "Entrées",
        items: ["Contrat signé", "Informations société", "Informations contact"],
      },
      {
        label: "Outils",
        items: ["Odoo CRM", "Signature électronique", "Webhooks", "FastAPI"],
      },
    ],
    code: `# Contrat signé
→ Déclencher le webhook
→ Créer le workflow d'intégration
→ Générer l'identifiant dossier`,
  },
  {
    n: "02",
    title: "Portail intelligent",
    icon: LayoutGrid,
    color: "from-green-500 to-teal-500",
    summary:
      "Le fichier Excel est remplacé par un portail dynamique qui guide le client et collecte toutes les données métier.",
    bullets: [
      {
        label: "Le client saisit",
        items: [
          "Nom et adresse du restaurant",
          "TVA et nombre d'employés",
          "Horaires d'ouverture et menu",
          "Fournisseurs, réservations et réglages POS",
        ],
      },
      {
        label: "Technologies",
        items: ["React / Next.js", "FastAPI", "PostgreSQL", "Authentification JWT"],
      },
    ],
  },
  {
    n: "03",
    title: "Extraction documentaire IA",
    icon: ScanText,
    color: "from-emerald-400 to-lime-500",
    summary:
      "OCR et modèles IA lisent les PDF, contrats, menus et documents fournisseurs pour produire des données structurées.",
    bullets: [
      {
        label: "Documents importés",
        items: [
          "Contrats PDF",
          "Dossiers employés",
          "Documents TVA",
          "Menus",
          "Documents fournisseurs",
        ],
      },
      {
        label: "Données extraites",
        items: [
          "Nombre d'employés",
          "Horaires de travail",
          "Numéro de TVA",
          "Informations restaurant",
        ],
      },
      {
        label: "Technologies",
        items: ["Tesseract / EasyOCR", "OpenAI + LangChain", "pdfplumber, pydantic"],
      },
    ],
  },
  {
    n: "04",
    title: "Moteur de validation",
    icon: ShieldCheck,
    color: "from-teal-500 to-emerald-500",
    summary:
      "Un moteur de règles et un score de confiance IA détectent les données manquantes ou peu fiables avant l'envoi dans Odoo.",
    bullets: [
      {
        label: "Contrôles",
        items: ["Contrats manquants", "TVA manquante", "Catégories menu manquantes"],
      },
      {
        label: "Technologies",
        items: ["Moteur de règles Python", "Scoring de confiance IA"],
      },
    ],
    code: `if employee_count == 0:
    raise MissingEmployeeError()`,
  },
  {
    n: "05",
    title: "Intégration Odoo",
    icon: Plug,
    color: "from-emerald-500 to-teal-600",
    summary:
      "Les données validées sont envoyées directement dans l'ERP Odoo via ORM, XML-RPC ou API REST.",
    bullets: [
      {
        label: "Modules cibles",
        items: ["CRM", "RH", "Comptabilité", "POS", "Site web", "Ticketing"],
      },
      {
        label: "Technologies",
        items: ["Odoo ORM", "XML-RPC", "API REST", "Python"],
      },
    ],
  },
  {
    n: "06",
    title: "Configuration automatique",
    icon: Wrench,
    color: "from-green-500 to-emerald-600",
    summary:
      "Les modules sont configurés automatiquement pour livrer un restaurant opérationnel dès la fin de l'intégration.",
    bullets: [
      {
        label: "POS",
        items: ["Tables", "Moyens de paiement", "Catégories de menu"],
      },
      {
        label: "RH",
        items: ["Comptes employés", "Contrats", "Plannings"],
      },
      {
        label: "Site web",
        items: ["Génération du site", "Paramétrage des réservations"],
      },
      {
        label: "Comptabilité",
        items: ["Règles TVA", "Factures", "Fournisseurs"],
      },
    ],
  },
  {
    n: "07",
    title: "Tableau de bord",
    icon: BarChart3,
    color: "from-teal-400 to-green-500",
    summary:
      "Une vision temps réel pour l'équipe OXO : avancement, blocages, documents manquants et tâches en attente.",
    bullets: [
      {
        label: "Affiche",
        items: ["Progression d'intégration", "Documents manquants", "Tâches en attente"],
      },
      {
        label: "Technologies",
        items: ["React + Chart.js", "FastAPI", "PostgreSQL"],
      },
    ],
  },
  {
    n: "08",
    title: "Assistant IA",
    icon: MessagesSquare,
    color: "from-emerald-500 to-lime-500",
    summary:
      "Un assistant RAG répond aux questions du client à partir de la documentation Odoo et du contexte du restaurant.",
    bullets: [
      {
        label: "Exemples",
        items: ['"Comment ajouter un employé ?"', '"Où modifier la TVA ?"'],
      },
      {
        label: "Technologies",
        items: ["RAG", "LangChain", "Base vectorielle", "OpenAI API"],
      },
    ],
  },
];

export default function Phases() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="phases" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            8 phases · 1 plateforme
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            À l'intérieur du moteur d'automatisation
          </h2>
          <p className="mt-4 text-slate-500">
            Chaque phase repose sur un service ciblé qui complète les modules
            standards d'Odoo sans personnalisation inutile.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul className="space-y-2">
              {phases.map((phase, i) => {
                const Icon = phase.icon;
                const active = selected === i;
                return (
                  <li key={phase.n}>
                    <button
                      onClick={() => setSelected(i)}
                      onMouseEnter={() => setSelected(i)}
                      className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                        active
                          ? "border-emerald-300 bg-emerald-50"
                          : "border-slate-200 bg-white hover:border-emerald-200 hover:bg-emerald-50/40"
                      }`}
                    >
                      <div
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${phase.color} text-white shadow-md`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs text-slate-400">
                            Phase {phase.n}
                          </span>
                          {active && (
                            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                              ACTIF
                            </span>
                          )}
                        </div>
                        <div className="mt-0.5 text-sm font-semibold text-slate-900">
                          {phase.title}
                        </div>
                      </div>
                      <ChevronRight
                        className={`h-4 w-4 text-slate-400 transition ${
                          active ? "translate-x-0.5 text-emerald-600" : ""
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-emerald-100 bg-white p-1 shadow-xl shadow-emerald-100/40">
              <div className="rounded-[14px] bg-white p-7">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${phases[selected].color} text-white shadow-lg`}
                    >
                      {(() => {
                        const Icon = phases[selected].icon;
                        return <Icon className="h-6 w-6" />;
                      })()}
                    </div>
                    <div>
                      <div className="font-mono text-xs text-slate-400">
                        Phase {phases[selected].n}
                      </div>
                      <h3 className="text-2xl font-semibold text-slate-900">
                        {phases[selected].title}
                      </h3>
                    </div>
                  </div>
                  <span className="hidden rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] uppercase tracking-wider text-slate-500 sm:inline">
                    {selected + 1} / {phases.length}
                  </span>
                </div>

                <p className="mt-5 text-slate-600">{phases[selected].summary}</p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {phases[selected].bullets.map((block) => (
                    <div
                      key={block.label}
                      className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
                    >
                      <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                        {block.label}
                      </div>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
                        {block.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-500" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {phases[selected].code && (
                  <div className="mt-6 overflow-hidden rounded-xl border border-emerald-100 bg-slate-900">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-red-300" />
                        <span className="h-2 w-2 rounded-full bg-amber-300" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                      </div>
                      <span className="font-mono text-[10px] text-slate-400">
                        workflow.py
                      </span>
                    </div>
                    <pre className="overflow-x-auto px-4 py-3 font-mono text-[13px] leading-relaxed text-slate-200">
                      <code>{phases[selected].code}</code>
                    </pre>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
