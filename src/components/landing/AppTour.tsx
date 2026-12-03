"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import mu1 from "@/assets/images/screens/mu1.png";
import mu2 from "@/assets/images/screens/mu2.png";
import mu3 from "@/assets/images/screens/mu3.png";
import mu4 from "@/assets/images/screens/mu4.png";
import mu5 from "@/assets/images/screens/mu5.png";
import mu6 from "@/assets/images/screens/mu6.png";
import mu7 from "@/assets/images/screens/mu7.png";
import { CheckIcon, SectionHeader } from "./ui";

type Screen = {
  image: StaticImageData;
  tag: string;
  title: string;
  description: string;
  benefits: string[];
  completoOnly?: boolean;
};

const screens: Screen[] = [
  {
    image: mu1,
    tag: "Inicio",
    title: "Todo lo que importa, en una sola pantalla.",
    description:
      "Al abrir la app, tus miembros ven su posición en el ranking, notificaciones activas, promociones y su plan nutricional asignado.",
    benefits: ["Notificaciones personalizadas", "Ranking de los más activos", "Promociones personalizadas"],
  },
  {
    image: mu2,
    tag: "Rutinas",
    title: "Su plan de entrenamiento, siempre a la mano.",
    description:
      "Cada miembro tiene su plan semanal organizado por día. Saben qué entrenar hoy, exploran rutinas disponibles y registran su progreso sin papel.",
    benefits: ["Plan semanal personalizado", "Entrenamiento del día destacado", "Biblioteca de rutinas por nivel"],
  },
  {
    image: mu3,
    tag: "Catálogo",
    title: "Tu tienda, abierta 24/7.",
    description:
      "Tus miembros consultan suplementos, bebidas y productos directamente desde la app. Una vitrina digital que impulsa las ventas sin personal adicional.",
    benefits: ["Catálogo digital personalizable", "Visibilidad 24/7 de tus productos", "Impulsa compras por impulso"],
  },
  {
    image: mu4,
    tag: "Nutrición",
    title: "Nutrición con IA, sin contratar nutricionistas.",
    description:
      "Fitzo calcula automáticamente las calorías y los macros según el perfil de cada miembro y le asigna un plan de alimentación.",
    benefits: [
      "Automatización de planes alimenticios",
      "Diferenciación inmediata de tu competencia",
      "Valor agregado de alto impacto",
    ],
    completoOnly: true,
  },
  {
    image: mu5,
    tag: "Ranking",
    title: "Competencia real que engancha.",
    description:
      "Tus miembros compiten por los primeros puestos, ganan títulos y no quieren perder su posición — lo que se traduce en menos cancelaciones.",
    benefits: [
      "Tabla de posiciones en tiempo real",
      "Títulos y rangos por rendimiento",
      "FOMO que convierte ausencias en asistencia",
    ],
  },
  {
    image: mu6,
    tag: "Rangos",
    title: "Sube de nivel según tu fuerza real.",
    description:
      "El rango se calcula con la fuerza relativa: el peso que levanta cada miembro dividido por su peso corporal. Un sistema justo que motiva a todos por igual.",
    benefits: [
      "Rangos basados en fuerza relativa, no en talla",
      "Guía clara de cómo subir de nivel",
      "Seguimiento por grupo muscular",
    ],
  },
  {
    image: mu7,
    tag: "Progresión",
    title: "Cada kilo importa. Cada sesión, registrada.",
    description:
      "Historial de carga por ejercicio, récord personal y progreso sesión a sesión. Ver el avance en una gráfica es el mejor motivador para volver mañana.",
    benefits: ["Récord personal por ejercicio", "Historial de carga con gráfica", "Detalle de cada sesión registrada"],
  },
];

export default function AppTour() {
  const [i, setI] = useState(0);
  const s = screens[i];
  const go = (d: number) => setI((prev) => (prev + d + screens.length) % screens.length);

  return (
    <section id="app" className="lp-section bg-zinc-50 scroll-mt-16">
      <div className="lp-container">
        <SectionHeader
          eyebrow="La app"
          title="Mira la app."
          lead="Una experiencia que tus miembros van a querer abrir todos los días."
        />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Pantallas de la app">
          {screens.map((sc, idx) => (
            <button
              key={sc.tag}
              role="tab"
              aria-selected={idx === i}
              onClick={() => setI(idx)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                idx === i
                  ? "bg-zinc-900 text-white"
                  : "bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400"
              }`}
            >
              {sc.tag}
            </button>
          ))}
        </div>

        <div className="lp-card p-8 md:p-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="flex justify-center">
            <Image
              key={s.tag}
              src={s.image}
              alt={`Pantalla de ${s.tag} en la app Fitzo`}
              sizes="(min-width: 768px) 288px, 224px"
              className="w-56 md:w-72 h-auto animate-fade-in"
            />
          </div>

          <div key={s.tag} className="animate-fade-in">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{s.tag}</span>
              {s.completoOnly && (
                <span className="rounded-full bg-gold/10 px-2.5 py-1 text-[11px] font-semibold text-gold">
                  Plan Completo
                </span>
              )}
            </div>
            <h3 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 leading-tight">
              {s.title}
            </h3>
            <p className="lp-lead mt-5">{s.description}</p>
            <ul className="mt-7 space-y-3">
              {s.benefits.map((b) => (
                <li key={b} className="flex items-center gap-3 text-zinc-700">
                  <CheckIcon className="text-gold flex-shrink-0" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-4">
              <button
                onClick={() => go(-1)}
                aria-label="Pantalla anterior"
                className="h-11 w-11 rounded-full border border-zinc-300 text-zinc-700 hover:border-zinc-900 transition-colors"
              >
                ←
              </button>
              <button
                onClick={() => go(1)}
                aria-label="Pantalla siguiente"
                className="h-11 w-11 rounded-full border border-zinc-300 text-zinc-700 hover:border-zinc-900 transition-colors"
              >
                →
              </button>
              <span className="text-sm tabular-nums text-zinc-500">
                {i + 1} / {screens.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
