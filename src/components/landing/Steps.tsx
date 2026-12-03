import { SectionHeader } from "./ui";

const steps = [
  {
    title: "Cero esfuerzo inicial",
    body: "Tú nos das los datos básicos y nosotros configuramos todo: perfiles, notificaciones y personalización. No tienes que aprender a programar nada.",
  },
  {
    title: "Toma el mando",
    body: "Carga tus rutinas y productos en minutos. El panel es tan intuitivo que tu equipo lo dominará en la primera hora de uso.",
  },
  {
    title: "Mira cómo crece",
    body: "Tus miembros compiten, compran y regresan. Reciben notificaciones que los reactivan y tú ves los resultados mientras el sistema trabaja solo.",
  },
];

export default function Steps() {
  return (
    <section className="lp-section bg-zinc-50">
      <div className="lp-container">
        <SectionHeader
          eyebrow="Cómo funciona"
          title="Listo en 3 pasos."
          lead="Tu gimnasio operando con Fitzo desde el primer día."
        />
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <li key={s.title} className="lp-card p-8">
              <span className="font-display text-5xl font-bold text-gold/25">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-6 font-display text-xl font-semibold text-zinc-900">{s.title}</h3>
              <p className="mt-3 text-zinc-600 leading-relaxed">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
