"use client";

import { useEffect, useRef, useState } from "react";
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
  const [frontPhotoId, setFrontPhotoId] = useState("chess");
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const reduced = usePrefersReducedMotion();
  const selectedPhoto = photoDumpPhotos.find(
    (photo) => photo.id === selectedPhotoId,
  );
  const gridPlacement = [
    "col-span-4 row-span-4",
    "col-span-4 col-start-5 row-span-2",
    "col-span-2 col-start-5 row-span-2 row-start-3",
    "col-span-2 col-start-7 row-start-3",
    "col-span-2 col-start-7 row-start-4",
  ];

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (selectedPhoto && !dialog.open) {
      dialog.showModal();
    } else if (!selectedPhoto && dialog.open) {
      dialog.close();
    }
  }, [selectedPhoto]);

  return (
    <section aria-labelledby="photo-dump-heading" className="flex h-full flex-col">
      <div>
        <p className="eyebrow">Photo dump · 5 moments</p>
        <h3
          id="photo-dump-heading"
          className="mt-2 font-display text-2xl italic leading-tight text-ink md:text-3xl"
        >
          Off the clock
        </h3>
      </div>

      <div
        className="mt-5 grid aspect-[5/4] grid-cols-8 grid-rows-4 gap-2 md:gap-3"
        role="group"
        aria-label="Five personal photos"
      >
        {photoDumpPhotos.map((photo, index) => {
          const isFront = photo.id === frontPhotoId;

          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => {
                setFrontPhotoId(photo.id);
                setSelectedPhotoId(photo.id);
              }}
              aria-label={`Enlarge photo: ${photo.caption}`}
              className={`relative h-full w-full overflow-hidden rounded-sm border-[5px] border-white bg-white p-0 text-left shadow-[0_10px_25px_rgba(0,0,0,0.15),0_2px_6px_rgba(0,0,0,0.08)] focus-visible:z-20 ${gridPlacement[index] ?? ""}`}
              style={{ zIndex: isFront ? 10 : 1 }}
              initial={{
                opacity: 1,
                y: reduced ? 0 : 6,
              }}
              animate={{
                opacity: 1,
                y: isFront ? -2 : 0,
                scale: isFront ? 1.02 : 1,
              }}
              whileHover={
                reduced ? undefined : { scale: 1.04, y: -5 }
              }
              transition={{
                duration: reduced ? 0 : 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 20vw"
                className="object-cover"
              />
              <span
                className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-1 pb-1 pt-5 text-center font-mono text-[0.65rem] uppercase leading-tight tracking-[0.08em] text-white md:text-xs"
              >
                {photo.caption}
              </span>
            </motion.button>
          );
        })}
      </div>
      <dialog
        ref={dialogRef}
        aria-label={selectedPhoto ? `Photo: ${selectedPhoto.caption}` : undefined}
        onCancel={() => setSelectedPhotoId(null)}
        onClose={() => setSelectedPhotoId(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedPhotoId(null);
          }
        }}
        className="fixed inset-0 m-0 h-dvh w-screen max-h-none max-w-none bg-transparent p-4 backdrop:bg-black/80"
      >
        {selectedPhoto ? (
          <div className="flex h-full w-full items-center justify-center">
            <figure className="relative flex h-full max-h-[85vh] w-full max-w-5xl flex-col items-center justify-center">
              <div className="relative min-h-0 w-full flex-1">
                <Image
                  src={selectedPhoto.image}
                  alt={selectedPhoto.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="mt-3 font-mono text-xs uppercase tracking-[0.15em] text-white">
                {selectedPhoto.caption}
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={() => setSelectedPhotoId(null)}
              className="absolute right-6 top-6 rounded-full bg-white px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] text-ink shadow-lg transition-colors hover:bg-accent hover:text-white"
            >
              Close
            </button>
          </div>
        ) : null}
      </dialog>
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
        className="mt-2 font-display text-2xl italic leading-tight text-ink md:text-3xl"
      >
        A little soundtrack
      </h3>
      <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-border/70 shadow-[0_10px_25px_rgba(0,0,0,0.15)]">
        <iframe
          title="Ahyan's Spotify playlist"
          src={spotifyPlaylistEmbedUrl}
          width="100%"
          height="480"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          className="block h-[480px] w-full border-0"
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
        </Reveal>

        <div className="mt-12 grid items-stretch gap-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-10 lg:gap-14">
          <SpotifySection />
          <PhotoDump />
        </div>
      </div>
    </section>
  );
}
