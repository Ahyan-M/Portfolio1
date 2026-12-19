"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { aboutBio } from "@/data/site";
import {
  photoDumpPhotos,
  spotifyPlaylistEmbedUrl,
  spotifyPlaylistUrl,
} from "@/data/personal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function PhotoDump() {
  const [frontPhotoId, setFrontPhotoId] = useState("photo-01");
  const reduced = usePrefersReducedMotion();
  const gridPlacement = [
    "col-span-2 md:col-span-2 md:row-span-2",
    "md:col-start-3 md:row-start-1 md:translate-y-5",
    "md:col-start-3 md:row-start-2",
    "md:col-start-1 md:row-start-3",
    "md:col-start-2 md:row-start-3 md:translate-y-5",
    "md:col-start-3 md:row-start-3",
  ];

  return (
    <section aria-labelledby="photo-dump-heading" className="flex h-full flex-col">
      <div>
        <p className="eyebrow">Photo dump · 6 moments</p>
        <h3
          id="photo-dump-heading"
          className="mt-3 font-display text-3xl italic leading-tight text-ink md:text-4xl"
        >
          Off the clock
        </h3>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-muted">
          A few moments away from work, from game days to everything in between.
        </p>
      </div>

      <div
        className="mt-8 grid grid-cols-2 items-start gap-x-5 gap-y-10 md:grid-cols-3 md:gap-x-8 md:gap-y-12"
        role="group"
        aria-label="Six personal photo placeholders"
      >
        {photoDumpPhotos.map((photo, index) => {
          const isFront = photo.id === frontPhotoId;

          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setFrontPhotoId(photo.id)}
              aria-label={
                isFront
                  ? `Photo ${index + 1}`
                  : `Bring photo ${index + 1} forward`
              }
              className={`relative mx-auto flex w-full flex-col rounded-sm border border-white bg-white p-3 pb-10 text-left shadow-[0_10px_25px_rgba(0,0,0,0.15),0_2px_6px_rgba(0,0,0,0.08)] focus-visible:z-20 ${gridPlacement[index] ?? ""}`}
              style={{ zIndex: isFront ? 10 : 1 }}
              initial={{
                opacity: 1,
                y: reduced ? 0 : 8,
                rotate: photo.rotation - (reduced ? 0 : 2),
              }}
              animate={{
                opacity: 1,
                y: isFront ? -2 : 0,
                rotate: photo.rotation,
                scale: isFront ? 1.025 : 1,
              }}
              whileHover={
                reduced ? undefined : { rotate: 0, scale: 1.05, y: -8 }
              }
              transition={{
                duration: reduced ? 0 : 0.3,
                delay: reduced ? 0 : index * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {photo.image ? (
                <Image
                  src={photo.image}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 768px) 92vw, 40vw"
                  className="block h-auto w-full object-contain"
                />
              ) : (
                <div
                  className="flex w-full items-center justify-center font-mono text-[0.6rem] uppercase tracking-[0.18em] text-ink/55"
                  style={{
                    aspectRatio: `${photo.width} / ${photo.height}`,
                    backgroundColor: photo.color,
                  }}
                >
                  Photo {String(index + 1).padStart(2, "0")}
                </div>
              )}
              {index === 0 || index === 4 ? (
                <span
                  aria-hidden
                  className="absolute -top-2 left-1/2 z-10 h-5 w-14 -translate-x-1/2 rotate-[-4deg] bg-accent/20"
                />
              ) : null}
              <span
                className="absolute bottom-2 left-2 right-2 text-center font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted"
                aria-hidden
              >
                A moment
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}

function SpotifySection() {
  return (
    <section
      aria-labelledby="spotify-heading"
      className="flex h-full flex-col"
    >
      <p className="eyebrow">On repeat</p>
      <h3
        id="spotify-heading"
        className="mt-3 font-display text-3xl italic leading-tight text-ink md:text-4xl"
      >
        A little soundtrack
      </h3>
      <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
        A few of my favourite tracks, all in one place.
      </p>
      <div className="mt-6 overflow-hidden rounded-[1.5rem] border border-border/70 shadow-[0_10px_25px_rgba(0,0,0,0.15)]">
        <iframe
          title="Ahyan's Spotify playlist"
          src={spotifyPlaylistEmbedUrl}
          width="100%"
          height="520"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="block h-[520px] w-full border-0"
        />
      </div>
      <a
        href={spotifyPlaylistUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex font-mono text-xs uppercase tracking-[0.18em] text-accent underline decoration-accent/50 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
      >
        Open full playlist on Spotify ↗
      </a>
    </section>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="bg-surface section-padding"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="01 — A little about me"
          title="A little beyond the spreadsheets"
          id="about-heading"
        />

        <Reveal delay={0.1} className="mt-10 max-w-5xl">
          <p className="max-w-2xl text-lg leading-relaxed text-muted">
            {aboutBio}
          </p>
          <p className="mt-5 font-display text-2xl italic leading-snug text-ink md:text-3xl">
            “Always up for a game, a new challenge, and a good conversation.”
          </p>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 lg:gap-14">
          <SpotifySection />
          <PhotoDump />
        </div>
      </div>
    </section>
  );
}
