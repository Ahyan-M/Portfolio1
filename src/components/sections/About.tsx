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
  const [frontPhotoId, setFrontPhotoId] = useState("photo-02");
  const reduced = usePrefersReducedMotion();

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
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          A few moments away from work, from game days to everything in between.
        </p>
      </div>

      <div
        className="mt-5 grid min-h-[720px] flex-1 content-between grid-cols-2 gap-x-4 gap-y-5 md:gap-x-3 lg:gap-x-5"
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
              className="relative mx-auto flex w-[88%] max-w-[180px] flex-col rounded-sm border border-white/90 bg-white p-2 pb-7 text-left shadow-[0_8px_24px_rgba(38,32,24,0.14)] focus-visible:z-10"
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
                  sizes="(max-width: 768px) 42vw, 180px"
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
              <span
                className="absolute bottom-2 left-2 right-2 text-center font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted"
                aria-hidden
              >
                A little moment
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
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
        A few of my favourite tracks, all in one place.
      </p>
      <div className="mt-6 overflow-hidden rounded-[1.25rem] border border-border/70 shadow-sm">
        <iframe
          title="Ahyan's Spotify playlist"
          src={spotifyPlaylistEmbedUrl}
          width="100%"
          height="720"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="block h-[720px] w-full border-0"
        />
      </div>
      <a
        href={spotifyPlaylistUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex font-mono text-xs uppercase tracking-wider text-muted underline decoration-border underline-offset-4 transition-colors hover:text-accent"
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

        <Reveal delay={0.1} className="mt-14 max-w-5xl">
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            {aboutBio}
          </p>
          <p className="mt-6 font-display text-2xl italic leading-snug text-ink md:text-3xl">
            “Always up for a game, a new challenge, and a good conversation.”
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-14 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] md:gap-10 lg:gap-16">
          <SpotifySection />
          <PhotoDump />
        </div>
      </div>
    </section>
  );
}
