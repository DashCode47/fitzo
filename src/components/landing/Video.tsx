"use client";

import { useEffect, useRef, useState } from "react";
import Player from "@vimeo/player";
import { SectionHeader } from "./ui";

export default function Video() {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<Player | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad || !iframeRef.current) return;

    const player = new Player(iframeRef.current);
    playerRef.current = player;

    player.ready().then(() => setIsReady(true));
    player.on("play", () => setIsPlaying(true));
    player.on("pause", () => setIsPlaying(false));
    player.on("ended", () => setIsPlaying(false));

    return () => { player.destroy(); };
  }, [shouldLoad]);

  const togglePlay = () => {
    if (!playerRef.current) return;
    isPlaying ? playerRef.current.pause() : playerRef.current.play();
  };

  return (
    <section className="lp-section">
      <div className="lp-container max-w-5xl">
        <SectionHeader
          eyebrow="Demo"
          title="Míralo en acción."
          lead="Así se ve Fitzo desde adentro — la experiencia que vivirán tus miembros cada día."
        />

        <div ref={containerRef} className="flex justify-center">
          <div
            className="relative w-full overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100 shadow-xl"
            style={{ aspectRatio: "16/9" }}
          >
            {shouldLoad && (
              <iframe
                ref={iframeRef}
                src="https://player.vimeo.com/video/1177014189?badge=0&autopause=0&player_id=0&app_id=58479&portrait=0&byline=0&title=0&controls=0"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media"
                loading="lazy"
                className="absolute inset-0 h-full w-full"
                title="Fitzo — Demo en video del software de gestión gamificado para gimnasios"
              />
            )}

            <button
              onClick={togglePlay}
              aria-label={isPlaying ? "Pausar" : "Reproducir"}
              className="group absolute inset-0 flex h-full w-full items-center justify-center"
            >
              <div
                className="flex h-16 w-16 items-center justify-center rounded-full bg-gold transition-all duration-300"
                style={{ opacity: isPlaying ? 0 : 1, transform: isPlaying ? "scale(0.8)" : "scale(1)" }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white" style={{ marginLeft: 3 }}>
                  <polygon points="5,3 19,12 5,21" />
                </svg>
              </div>
              {isReady && isPlaying && (
                <div className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-black/50 opacity-0 transition-opacity group-hover:opacity-100">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                    <rect x="5" y="3" width="4" height="18" rx="1" />
                    <rect x="15" y="3" width="4" height="18" rx="1" />
                  </svg>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
