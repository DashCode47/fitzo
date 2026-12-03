import { FAQS } from "@/lib/site";
import { SectionHeader } from "./ui";

export default function Faq() {
  return (
    <section id="faq" className="lp-section bg-zinc-50 scroll-mt-16">
      <div className="lp-container max-w-3xl">
        <SectionHeader eyebrow="Preguntas frecuentes" title="Preguntas, respondidas." />
        <div className="divide-y divide-zinc-200 border-y border-zinc-200">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold text-zinc-900 [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-zinc-300 text-zinc-600 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 pr-14 text-zinc-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
