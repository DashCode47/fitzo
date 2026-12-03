import { PLANS, PLAN_TERMS, whatsappLink } from "@/lib/site";
import { CheckIcon, SectionHeader } from "./ui";

export default function Pricing() {
  return (
    <section id="precios" className="lp-section scroll-mt-16">
      <div className="lp-container">
        <SectionHeader
          eyebrow="Precios"
          title="Dos planes. Sin sorpresas."
          lead="Empieza con un mes gratis, sin tarjeta y sin contratos."
        />

        <div className="mx-auto grid max-w-4xl grid-cols-1 md:grid-cols-2 gap-5">
          {PLANS.map((p) => {
            const dark = p.highlighted;
            return (
              <div
                key={p.id}
                className={`relative flex flex-col rounded-3xl p-8 md:p-10 ${
                  dark ? "bg-zinc-900 text-white" : "lp-card"
                }`}
              >
                {dark && (
                  <span className="absolute -top-3 left-8 rounded-full bg-gold px-3 py-1 text-xs font-semibold text-white">
                    Incluye IA y comunidad
                  </span>
                )}
                <h3 className={`font-display text-xl font-semibold ${dark ? "text-white" : "text-zinc-900"}`}>{p.name}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-zinc-400" : "text-zinc-600"}`}>
                  {p.description}
                </p>

                <div className="mt-8 flex items-end gap-1">
                  <span className="font-display text-6xl font-bold tracking-tight">${p.price}</span>
                  <span className={`mb-2 text-sm ${dark ? "text-zinc-400" : "text-zinc-500"}`}>/mes</span>
                </div>
                <p className={`mt-1 text-xs ${dark ? "text-zinc-500" : "text-zinc-400"}`}>por gimnasio · USD</p>

                <ul className="mt-8 space-y-3 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className={`flex items-start gap-3 text-sm ${dark ? "text-zinc-200" : "text-zinc-700"}`}>
                      <CheckIcon className={`mt-0.5 flex-shrink-0 ${dark ? "text-gold-light" : "text-gold"}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappLink(
                    `Hola, me interesa el plan ${p.name} de Fitzo ($${p.price}/mes) para mi gimnasio 💪`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-10 ${dark ? "btn-lp-primary" : "btn-lp-dark"}`}
                >
                  Empezar mes gratis
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-zinc-500">{PLAN_TERMS}</p>
      </div>
    </section>
  );
}
