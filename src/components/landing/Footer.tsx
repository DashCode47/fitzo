import Link from "next/link";
import { Logo } from "./ui";

const columns: Record<string, { label: string; href: string }[]> = {
  Producto: [
    { label: "La app", href: "#app" },
    { label: "Funciones", href: "#funciones" },
    { label: "Precios", href: "#precios" },
    { label: "Blog", href: "/blog" },
  ],
  Soporte: [
    { label: "Contacto", href: "https://wa.me/593978724619" },
    { label: "Centro de ayuda", href: "/soporte" },
    { label: "Preguntas frecuentes", href: "#faq" },
  ],
  Legal: [
    { label: "Privacidad", href: "/privacidad" },
    { label: "Términos de uso", href: "/terminos" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 pt-16 pb-10">
      <div className="lp-container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <p className="mt-4 max-w-[200px] text-sm text-zinc-500 leading-relaxed">
              El sistema que hace que tus miembros vuelvan — mes tras mes.
            </p>
          </div>
          {Object.entries(columns).map(([title, items]) => (
            <div key={title}>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-900">{title}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="text-sm text-zinc-500 hover:text-gold transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-3 border-t border-zinc-200 pt-8 text-sm text-zinc-400">
          <p>© {new Date().getFullYear()} Fitzo. Todos los derechos reservados.</p>
          <p className="text-xs">Hecho con 🦾 para gimnasios que van en serio.</p>
        </div>
      </div>
    </footer>
  );
}
