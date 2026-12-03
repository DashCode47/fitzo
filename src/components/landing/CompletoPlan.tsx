import { PLANS } from "@/lib/site";
import { CheckIcon, SectionHeader } from "./ui";

const goals = ["Ganancia muscular", "Pérdida de grasa", "Rendimiento deportivo", "Resistencia cardiovascular"];

export default function CompletoPlan() {
  const completo = PLANS.find((p) => p.id === "completo")!;

  const cards = [
    {
      title: "Nutrición con IA",
      body: "Tus miembros ingresan su peso, altura, edad y objetivo. Fitzo calcula sus calorías y macros y les asigna un plan de alimentación — sin que tengas que contratar a un nutricionista.",
      list: goals,
      listLabel: "Objetivos",
    },
    {
      title: "Comunidad",
      body: "Un feed social para tu gimnasio: tus miembros publican sus entrenamientos y su progreso, y ven los de los demás miembros.",
      list: ["Entrenamientos publicados", "Progreso visible para el gimnasio"],
      listLabel: "Qué comparten",
    },
  ];

  return (
    <section className="lp-section">
      <div className="lp-container">
        <SectionHeader
          eyebrow={`Plan ${completo.name} · $${completo.price}/mes`}
          title="Más valor para tus miembros."
          lead={`El plan ${completo.name} suma dos funciones que tus miembros usarán todos los días.`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((c) => (
            <div key={c.title} className="lp-card p-8 md:p-10">
              <span className="inline-block rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold">
                Incluido en {completo.name}
              </span>
              <h3 className="mt-5 font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-900">{c.title}</h3>
              <p className="mt-4 text-zinc-600 leading-relaxed">{c.body}</p>
              <p className="mt-7 text-xs font-semibold uppercase tracking-widest text-zinc-400">{c.listLabel}</p>
              <ul className="mt-3 space-y-2.5">
                {c.list.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-zinc-700">
                    <CheckIcon className="text-gold flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
