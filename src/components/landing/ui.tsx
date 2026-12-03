import Image from "next/image";
import IconImg from "@/app/icon.png";
import { STORE_LINKS } from "@/lib/site";

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.51 5.833L.057 23.25a.75.75 0 00.918.928l5.555-1.43A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.886 0-3.66-.523-5.176-1.432l-.372-.22-3.849.99.999-3.75-.242-.386A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
    </svg>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function AppleLogo() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z" />
    </svg>
  );
}

function PlayLogo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.6 1.8c-.37.2-.6.6-.6 1.1v18.2c0 .5.23.9.6 1.1L13.7 12 3.6 1.8zm11.5 11.6 2.4 2.4-11.2 6.4 8.8-8.8zm0-2.8L6.3 1.8l11.2 6.4-2.4 2.4zm5.4 3.1-2.6 1.5-2.6-2.6 2.6-2.6 2.6 1.5c.8.5.8 1.7 0 2.2z" />
    </svg>
  );
}

export function StoreBadges({ dark = false }: { dark?: boolean }) {
  const base = dark
    ? "bg-white text-zinc-900 hover:bg-zinc-200"
    : "bg-zinc-900 text-white hover:bg-zinc-700";
  const badges = [
    { href: STORE_LINKS.appStore, small: "Descárgala en", big: "App Store", logo: <AppleLogo /> },
    { href: STORE_LINKS.googlePlay, small: "Disponible en", big: "Google Play", logo: <PlayLogo /> },
  ];
  return (
    <div className="flex flex-wrap items-center gap-3">
      {badges.map((b) => (
        <a
          key={b.big}
          href={b.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2.5 rounded-xl px-4 py-2 transition-colors ${base}`}
        >
          {b.logo}
          <span className="flex flex-col leading-none text-left">
            <span className="text-[10px] opacity-70">{b.small}</span>
            <span className="text-sm font-semibold mt-0.5">{b.big}</span>
          </span>
        </a>
      ))}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  center = true,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={center ? "text-center max-w-2xl mx-auto mb-14 md:mb-16" : "mb-10"}>
      <span className="lp-eyebrow">{eyebrow}</span>
      <h2 className="lp-h2">{title}</h2>
      {lead && <p className="lp-lead mt-5">{lead}</p>}
    </div>
  );
}

export function Logo({ size = 40 }: { size?: number }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className="relative overflow-hidden rounded-xl bg-black shadow-sm"
        style={{ width: size, height: size }}
      >
        <Image
          src={IconImg}
          alt=""
          fill
          sizes={`${size * 2}px`}
          className="object-cover scale-[1.3]"
          priority
        />
      </span>
      <span className="font-display text-xl font-bold tracking-tight text-zinc-900">Fitzo</span>
    </span>
  );
}
