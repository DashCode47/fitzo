import Image from "next/image";
import mu1 from "@/assets/images/screens/mu1.png";
import { WHATSAPP_DEMO, PLANS } from "@/lib/site";
import { StoreBadges, WhatsAppIcon } from "./ui";

const stats = [
  { value: "iOS + Android", label: "App para tus miembros" },
  { value: "24 h", label: "Para tener tu gimnasio listo" },
  { value: "24/7", label: "Soporte incluido" },
  { value: "98%", label: "Uptime del sistema" },
  { value: "1 mes", label: "Gratis, sin tarjeta" },
  { value: "Sin contratos", label: "Cancela cuando quieras" },
];

export default function Hero() {
  const minPrice = Math.min(...PLANS.map((p) => p.price));

  return (
    <section className="relative overflow-hidden pt-28 md:pt-36">
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[640px] w-[640px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.25) 0%, transparent 65%)" }}
        aria-hidden="true"
      />

      <div className="lp-container relative grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold mb-7">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
            La app que gamifica tu gimnasio
          </span>

          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.02] text-zinc-900">
            Tu gimnasio.
            <br />
            Tu marca.
            <br />
            <span className="text-gold">Listo en 24 horas.</span>
          </h1>

          <p className="lp-lead mt-7 max-w-xl mx-auto lg:mx-0">
            Fitzo es la app para gimnasios que convierte el entrenamiento en competencia: rankings,
            rutinas, notificaciones automáticas y nutrición con IA — con la identidad de tu gimnasio.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
            <a href={WHATSAPP_DEMO} target="_blank" rel="noopener noreferrer" className="btn-lp-primary">
              <WhatsAppIcon size={16} />
              Activar mi gimnasio gratis
            </a>
            <a href="#app" className="btn-lp-ghost">
              Ver la app
            </a>
          </div>

          <p className="mt-6 text-sm text-zinc-500">
            Desde <span className="font-semibold text-zinc-900">${minPrice}/mes</span> por gimnasio · 1 mes gratis, sin
            tarjeta
          </p>

          <div className="mt-10 flex flex-col items-center lg:items-start gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              App para miembros disponible en
            </span>
            <StoreBadges />
          </div>
        </div>

        <div className="relative flex justify-center">
          <div
            className="absolute inset-x-10 top-10 bottom-0 rounded-[48px] bg-gradient-to-b from-gold/15 to-gold/0"
            aria-hidden="true"
          />
          <Image
            src={mu1}
            alt="Pantalla de inicio de la app Fitzo"
            priority
            sizes="(min-width: 1024px) 320px, 260px"
            className="relative w-64 md:w-80 h-auto drop-shadow-2xl"
          />
        </div>
      </div>

      {/* Stats strip */}
      <div className="lp-container relative mt-20 md:mt-28">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-y border-zinc-200">
          {stats.map((s) => (
            <div key={s.label} className="py-8 px-4 text-center border-zinc-200 [&:not(:last-child)]:lg:border-r">
              <div className="font-display text-2xl md:text-3xl font-bold text-zinc-900">{s.value}</div>
              <div className="mt-1.5 text-xs md:text-sm text-zinc-500">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
