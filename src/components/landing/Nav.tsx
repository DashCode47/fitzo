"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { WHATSAPP_DEMO } from "@/lib/site";
import { Logo } from "./ui";

const links = [
  { label: "La app", href: "#app" },
  { label: "Funciones", href: "#funciones" },
  { label: "Precios", href: "#precios" },
  { label: "Preguntas", href: "#faq" },
  { label: "Blog", href: "/blog" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-white/90 backdrop-blur-md border-b border-zinc-200" : "bg-transparent"
      }`}
    >
      <nav className="lp-container flex h-16 md:h-20 items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="Fitzo — Software de gestión para gimnasios">
          <Logo />
        </Link>

        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={WHATSAPP_DEMO}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex btn-lp-primary !py-2.5 !px-5 !text-xs"
        >
          Prueba gratis
        </a>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          <span className={`block h-0.5 w-6 bg-zinc-900 transition-all ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-zinc-900 transition-all ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-zinc-900 transition-all ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-6 py-6 flex flex-col gap-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 text-lg font-medium text-zinc-700"
            >
              {l.label}
            </Link>
          ))}
          <a href={WHATSAPP_DEMO} target="_blank" rel="noopener noreferrer" className="btn-lp-primary mt-3">
            Activar mi gimnasio gratis
          </a>
        </div>
      )}
    </header>
  );
}
