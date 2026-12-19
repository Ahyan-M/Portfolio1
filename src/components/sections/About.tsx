"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { aboutBio } from "@/data/site";
import {
  photoDumpSets,
  spotifyPlaylistEmbedUrl,
  spotifyPlaylistUrl,
} from "@/data/personal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

function PhotoDump() {
  const [activeSetIndex, setActiveSetIndex] = useState(0);
  const [frontPhotoId, setFrontPhotoId] = useState("photo-02");
  const reduced = usePrefersReducedMotion();
  const activeSet = photoDumpSets[activeSetIndex];

  const showNextSet = () => {
    const nextIndex = (activeSetIndex + 1) % photoDumpSets.length;
    setActiveSetIndex(nextIndex);
    setFrontPhotoId(photoDumpSets[nextIndex].photos[1].id);
  };

  return (
    <div className="mx-auto w-full max-w-[520px]">
      <div className="mb-5">
        <div className="flex items-center justify-between">
          <p className="eyebrow">Photo dump</p>
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.65rem] text-muted">
              {String(activeSetIndex + 1).padStart(2, "0")} /{" "}
              {String(photoDumpSets.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={showNextSet}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-lg text-ink transition-colors hover:border-accent hover:text-accent"
              aria-label="Shuffle to the next three photos"
            >
              ↻
            </button>
          </div>
        </div>
        <h3 className="mt-3 font-display text-3xl italic leading-tight text-ink md:text-4xl">
          Off the clock
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
          A few moments away from work, from game days to everything in between.
        </p>
      </div>

      <div
        className="relative h-[390px] w-full md:h-[460px]"
        role="group"
        aria-label={`Photo dump set ${activeSetIndex + 1} of ${photoDumpSets.length}`}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSetIndex}
            className="absolute inset-0"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18, rotate: 3 }}
            transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            {activeSet.photos.map((photo, index) => {
              const isFront = photo.id === frontPhotoId;

              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => setFrontPhotoId(photo.id)}
                  aria-label={
                    isFront
                      ? `Photo ${activeSetIndex * 3 + index + 1}`
                      : `Bring photo ${activeSetIndex * 3 + index + 1} to the front`
                  }
                  className="absolute rounded-sm border border-white/90 bg-white p-2 pb-7 text-left shadow-[0_8px_24px_rgba(38,32,24,0.16)] focus-visible:z-30"
                  style={{
                    left: `${photo.left}%`,
                    top: `${photo.top}px`,
                    width: "56%",
                    zIndex: isFront ? 20 : index + 1,
                  }}
                  initial={{
                    opacity: 0,
                    y: reduced ? 0 : 14 + index * 6,
                    rotate: photo.rotation - (reduced ? 0 : 4),
                  }}
                  animate={{
                    opacity: 1,
                    y: isFront ? -4 : 0,
                    rotate: photo.rotation,
                    scale: isFront ? 1.025 : 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: reduced ? 0 : 22,
                    rotate: photo.rotation + 8,
                  }}
                  transition={{
                    duration: reduced ? 0 : 0.36,
                    delay: reduced ? 0 : index * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {photo.image ? (
                    <Image
                      src={photo.image}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      sizes="(max-width: 768px) 54vw, 280px"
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
                      Photo {String(activeSetIndex * 3 + index + 1).padStart(2, "0")}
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
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function SpotifySection() {
  return (
    <section
      aria-labelledby="spotify-heading"
      className="mt-14 border-t border-border pt-8 md:mt-16 md:pt-10"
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
          height="560"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="block h-[560px] w-full border-0"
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

        <div className="mt-14 grid items-start gap-14 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:gap-10 lg:gap-16">
          <div>
            <Reveal delay={0.1}>
              <p className="max-w-xl text-lg leading-relaxed text-muted">
                {aboutBio}
              </p>
              <p className="mt-6 font-display text-2xl italic leading-snug text-ink md:text-3xl">
                “Always up for a game, a new challenge, and a good conversation.”
              </p>
            </Reveal>
            <SpotifySection />
          </div>

          <Reveal delay={0.12} y={24}>
            <PhotoDump />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
