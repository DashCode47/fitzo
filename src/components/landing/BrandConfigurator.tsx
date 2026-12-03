"use client";

import { useState } from "react";
import { CheckIcon, SectionHeader } from "./ui";
import { WHATSAPP_DEMO } from "@/lib/site";

const customizations = [
  "Colores de marca",
  "Logo del gimnasio",
  "Nombre de la app",
  "Nombre del ranking",
  "Recompensas propias",
  "Banners y promociones",
];

const swatches = ["#7B2FF7", "#2563EB", "#16A34A", "#EA580C", "#DC2626", "#DB2777", "#0F172A"];

export default function BrandConfigurator() {
  const [name, setName] = useState("Tu Gimnasio");
  const [color, setColor] = useState(swatches[0]);
  const display = name.trim() || "Tu Gimnasio";

  return (
    <section className="lp-section bg-zinc-50">
      <div className="lp-container grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeader
            center={false}
            eyebrow="Tu marca"
            title="Tu gimnasio, tu identidad."
            lead={
              <>
                Fitzo se adapta a la imagen de tu negocio. Tus miembros verán{" "}
                <span className="font-semibold text-zinc-900">tu marca</span> — no la nuestra. Personalízala desde el
                panel de administración.
              </>
            }
          />
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {customizations.map((c) => (
              <li key={c} className="flex items-center gap-3 text-zinc-700">
                <CheckIcon className="text-gold flex-shrink-0" />
                {c}
              </li>
            ))}
          </ul>
          <a href={WHATSAPP_DEMO} target="_blank" rel="noopener noreferrer" className="btn-lp-dark mt-10">
            Ver demo personalizada
          </a>
        </div>

        {/* Interactive preview */}
        <div className="lp-card p-6 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 items-center">
            <div className="space-y-6">
              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Nombre de tu gimnasio</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={22}
                  className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-zinc-900 outline-none focus:border-zinc-900"
                />
              </label>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Prueba un color</span>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {swatches.map((c) => (
                    <button
                      key={c}
                      onClick={() => setColor(c)}
                      aria-label={`Color ${c}`}
                      aria-pressed={color === c}
                      className={`h-9 w-9 rounded-full transition-transform ${
                        color === c ? "ring-2 ring-offset-2 ring-zinc-900 scale-110" : ""
                      }`}
                      style={{ background: c }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Phone mock */}
            <div className="mx-auto w-52 rounded-[36px] border-[6px] border-zinc-900 bg-white p-3 shadow-2xl">
              <div className="flex justify-between px-2 text-[9px] font-semibold text-zinc-400">
                <span>9:41</span>
                <span>●●●</span>
              </div>
              <div className="mt-2 rounded-2xl p-4 text-white transition-colors" style={{ background: color }}>
                <p className="text-[9px] uppercase tracking-widest opacity-80">Bienvenido a</p>
                <p className="mt-0.5 truncate font-display text-base font-bold">{display}</p>
              </div>
              <div className="mt-3 space-y-2">
                {[70, 55, 40].map((w, idx) => (
                  <div key={w} className="flex items-center gap-2 rounded-xl border border-zinc-100 p-2.5">
                    <span
                      className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white"
                      style={{ background: color, opacity: 1 - idx * 0.25 }}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex-1 space-y-1">
                      <div className="h-1.5 rounded-full bg-zinc-200" style={{ width: `${w}%` }} />
                      <div className="h-1.5 w-1/3 rounded-full bg-zinc-100" />
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="mt-3 rounded-xl py-2.5 text-center text-[10px] font-semibold text-white transition-colors"
                style={{ background: color }}
              >
                Ver ranking
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
