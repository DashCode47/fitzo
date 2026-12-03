import { SectionHeader } from "./ui";

const features = [
  {
    title: "Check-in automático",
    body: "Fitzo detecta la entrada y salida del gimnasio por geolocalización. Cada entrenamiento validado suma XP y mantiene la racha.",
    icon: "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  },
  {
    title: "Fitzo Legends",
    body: "Un ranking mensual: cada mes se resetean los puntos y todos tienen una oportunidad de llegar al podio.",
    icon: "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3",
  },
  {
    title: "Rangos por fuerza",
    body: "El rango se calcula con la fuerza relativa: el peso que levanta cada miembro dividido por su peso corporal.",
    icon: "M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11",
  },
  {
    title: "Notificaciones inteligentes",
    body: "Cuando un miembro lleva días sin ir, Fitzo le envía una notificación push personalizada. También por cumpleaños y promociones.",
    icon: "M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0",
  },
  {
    title: "Rutinas y progresión",
    body: "Plan semanal por día, biblioteca de rutinas por nivel e historial de carga con récord personal por ejercicio.",
    icon: "M3 3v18h18M7 15l4-4 3 3 5-6",
  },
  {
    title: "Catálogo de productos",
    body: "Tus miembros consultan suplementos, bebidas y productos desde la app. Una vitrina digital abierta 24/7.",
    icon: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0",
  },
];

export default function Features() {
  return (
    <section id="funciones" className="lp-section scroll-mt-16">
      <div className="lp-container">
        <SectionHeader
          eyebrow="Por qué funciona"
          title="Retención que no depende de ti."
          lead="La gamificación crea una adicción saludable. Cuando tus miembros ven que bajan en el ranking, regresan sin que tú tengas que llamarlos."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="lp-card p-7 hover:border-zinc-300 transition-colors">
              <div className="h-11 w-11 rounded-2xl bg-gold/10 text-gold flex items-center justify-center mb-6">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={f.icon} />
                </svg>
              </div>
              <h3 className="font-display text-lg font-semibold text-zinc-900">{f.title}</h3>
              <p className="mt-2 text-zinc-600 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
