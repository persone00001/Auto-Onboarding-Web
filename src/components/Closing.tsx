import { Quote } from "lucide-react";

export default function Closing() {
  return (
    <section id="closing" className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <div className="relative overflow-hidden rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-green-50 p-10 md:p-14 shadow-2xl shadow-emerald-100/40">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-green-200/40 blur-3xl" />

          <div className="relative">
            <Quote className="h-10 w-10 text-emerald-500/70" />
            <p className="mt-6 text-2xl font-medium leading-snug text-slate-900 md:text-3xl">
              "Je commencerais par cartographier le parcours d'intégration et par
              identifier les endroits où les modules standards d'Odoo répondent
              déjà au besoin. J'éviterais toute personnalisation inutile et je ne
              construirais des services Python et des intégrations IA que là où
              ils créent{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
                une vraie valeur supplémentaire.
              </span>
              "
            </p>

            <div className="mt-8 flex items-center gap-4 border-t border-slate-200 pt-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-600 font-semibold text-white">
                OX
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">
                  Message de clôture d'entretien
                </div>
                <div className="text-xs text-slate-500">
                  OXO · Vision produit & engineering
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
