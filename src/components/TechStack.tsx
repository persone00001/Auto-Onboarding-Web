const stack = [
  { c: "Back-end", t: "Python + FastAPI", g: "from-emerald-200 to-green-100" },
  { c: "ERP", t: "Odoo", g: "from-green-200 to-emerald-100" },
  { c: "Base de données", t: "PostgreSQL", g: "from-teal-100 to-emerald-100" },
  { c: "Automatisation", t: "n8n", g: "from-lime-100 to-green-100" },
  { c: "OCR", t: "Tesseract", g: "from-emerald-100 to-lime-100" },
  { c: "IA", t: "OpenAI API", g: "from-green-100 to-teal-100" },
  { c: "Front-end", t: "React / Next.js", g: "from-emerald-200 to-teal-100" },
  { c: "Authentification", t: "JWT", g: "from-lime-100 to-emerald-100" },
  { c: "Tableau de bord", t: "Chart.js", g: "from-teal-100 to-green-100" },
  { c: "Intégration API", t: "REST / XML-RPC", g: "from-emerald-100 to-green-100" },
  { c: "Stockage fichiers", t: "S3 ou local", g: "from-green-100 to-lime-100" },
  { c: "RAG / Vectoriel", t: "LangChain", g: "from-emerald-200 to-green-100" },
];

export default function TechStack() {
  return (
    <section id="stack" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
            Technologies
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Robuste · moderne · pensée pour Odoo
          </h2>
          <p className="mt-4 text-slate-500">
            On s'appuie sur les modules standards d'Odoo, puis on ajoute des
            services Python et IA uniquement là où ils créent une vraie valeur.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {stack.map((item) => (
            <div
              key={item.c}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:bg-emerald-50/40"
            >
              <div
                className={`absolute -right-10 -top-10 h-24 w-24 rounded-full bg-gradient-to-br ${item.g} opacity-70 blur-2xl transition group-hover:opacity-100`}
              />
              <div className="relative">
                <div className="text-[10px] font-semibold uppercase tracking-[0.15em] text-slate-400">
                  {item.c}
                </div>
                <div className="mt-2 text-lg font-semibold text-slate-900">{item.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
