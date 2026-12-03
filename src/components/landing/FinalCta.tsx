import { WHATSAPP_DEMO } from "@/lib/site";
import { StoreBadges, WhatsAppIcon } from "./ui";

export default function FinalCta() {
  return (
    <section className="lp-section">
      <div className="lp-container">
        <div className="relative overflow-hidden rounded-[40px] bg-zinc-900 px-8 py-16 md:px-16 md:py-24 text-center">
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(ellipse, rgba(123,47,247,0.45) 0%, transparent 65%)" }}
            aria-hidden="true"
          />
          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              1 mes gratis · sin tarjeta · sin contratos
            </span>
            <h2 className="mt-5 font-display text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.05]">
              Tu gimnasio, listo
              <br />
              en 24 horas.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400 leading-relaxed">
              Nosotros configuramos todo — tú solo dinos el nombre de tu gimnasio y en un día ya estás operando.
            </p>
            <div className="mt-10 flex justify-center">
              <a href={WHATSAPP_DEMO} target="_blank" rel="noopener noreferrer" className="btn-lp-primary">
                <WhatsAppIcon size={16} />
                Quiero activar mi gimnasio
              </a>
            </div>
            <div className="mt-10 flex justify-center">
              <StoreBadges dark />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
