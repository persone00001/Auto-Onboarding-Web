import { useState } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";

type Msg = { role: "user" | "ai"; text: string };

const seedConversation: Msg[] = [
  { role: "user", text: "Comment ajouter un nouvel employé à mon restaurant ?" },
  {
    role: "ai",
    text: "Dans Odoo, allez dans RH → Employés → Nouveau. Dans ce projet, l'IA peut aussi préremplir la fiche depuis un PDF de contrat.",
  },
  { role: "user", text: "Où modifier le numéro de TVA ?" },
  {
    role: "ai",
    text: "Paramètres → Sociétés → votre restaurant → champ TVA. Une fois mis à jour, la comptabilité reprend automatiquement cette valeur.",
  },
];

const suggestions = [
  "Comment ajouter un moyen de paiement ?",
  "Comment générer le site web ?",
  "Où voir mes rapports POS ?",
];

function getDemoAnswer(question: string) {
  const normalized = question.toLowerCase();

  if (normalized.includes("employ")) {
    return "Pour ajouter un employé : RH → Employés → Nouveau. Si le contrat est chargé dans le portail, l'IA peut extraire automatiquement le nom, le type de contrat et le planning.";
  }

  if (normalized.includes("tva")) {
    return "La TVA se modifie dans Paramètres → Sociétés → fiche du restaurant. Le moteur de validation vérifie aussi la présence du numéro avant la synchronisation comptable.";
  }

  if (normalized.includes("site") || normalized.includes("web")) {
    return "Le site peut être généré automatiquement après validation du menu, des horaires et des paramètres de réservation. Cela correspond à la phase de configuration automatique.";
  }

  if (normalized.includes("paiement")) {
    return "Les moyens de paiement sont configurés dans le module POS. Ils peuvent être préchargés automatiquement pendant la phase de setup pour éviter toute ressaisie.";
  }

  if (normalized.includes("pos") || normalized.includes("caisse") || normalized.includes("rapport")) {
    return "Les rapports POS sont accessibles dans Point de Vente → Reporting. Le tableau de bord OXO expose aussi un résumé d'avancement sans ouvrir Odoo.";
  }

  return "Je peux répondre aux questions sur les employés, la TVA, le POS, le site web ou les réservations. Cette réponse est simulée pour la démo, mais l'objectif réel est un assistant RAG connecté à la documentation Odoo.";
}

export default function Assistant() {
  const [messages, setMessages] = useState<Msg[]>(seedConversation);
  const [input, setInput] = useState("");

  function send(text?: string) {
    const value = (text ?? input).trim();
    if (!value) return;

    setMessages((current) => [
      ...current,
      { role: "user", text: value },
      {
        role: "ai",
        text: getDemoAnswer(value),
      },
    ]);
    setInput("");
  }

  return (
    <section id="assistant" className="relative px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
              Phase 08 · Assistant IA
            </div>
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Des réponses ancrées dans la documentation Odoo
            </h2>
            <p className="mt-4 text-slate-500">
              Un assistant conversationnel disponible 24/7 dans le portail pour
              aider le client à finaliser son onboarding sans solliciter l'équipe
              OXO à chaque question.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-slate-600">
              {[
                "Réduit les tickets de support en répondant instantanément aux questions fréquentes",
                "Peut citer la documentation Odoo pertinente dans une vraie version RAG",
                "Escalade vers un agent humain si le score de confiance est trop faible",
              ].map((text) => (
                <li key={text} className="flex items-start gap-3">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  {text}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-white p-1.5 shadow-2xl shadow-emerald-100/40">
            <div className="rounded-[14px] bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-green-600">
                    <Bot className="h-4 w-4 text-white" />
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-400" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-900">Assistant OXO</div>
                    <div className="text-[10px] text-green-700">En ligne · prêt pour le RAG</div>
                  </div>
                </div>
                <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] text-slate-500">
                  GPT · LangChain
                </span>
              </div>

              <div className="max-h-[360px] space-y-4 overflow-y-auto px-5 py-5">
                {messages.map((message, i) => (
                  <div
                    key={i}
                    className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
                  >
                    <div
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                        message.role === "user"
                          ? "bg-slate-100 text-slate-600"
                          : "bg-gradient-to-br from-emerald-500 to-green-600 text-white"
                      }`}
                    >
                      {message.role === "user" ? (
                        <User className="h-3.5 w-3.5" />
                      ) : (
                        <Bot className="h-3.5 w-3.5" />
                      )}
                    </div>
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                        message.role === "user"
                          ? "bg-emerald-100 text-slate-900"
                          : "bg-slate-50 text-slate-700"
                      }`}
                    >
                      {message.text}
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-slate-100 px-5 pb-4 pt-3">
                <div className="mb-3 flex flex-wrap gap-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => send(suggestion)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 transition hover:border-emerald-300 hover:text-slate-900"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send();
                  }}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 focus-within:border-emerald-300"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Posez une question sur l'onboarding restaurant…"
                    className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-md transition hover:shadow-lg hover:shadow-emerald-200"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
