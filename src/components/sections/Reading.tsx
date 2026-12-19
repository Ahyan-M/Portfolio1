import Image from "next/image";
import { readingBooks } from "@/data/reading";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Reading() {
  return (
    <section
      id="reading"
      className="bg-canvas section-padding"
      aria-labelledby="reading-heading"
    >
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="07 — Reading"
          title="On my bookshelf"
          description="A few books I’m making time for lately."
          id="reading-heading"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {readingBooks.map((book) => (
            <article
              key={book.id}
              className="group flex gap-5 rounded-2xl border border-border/70 bg-surface p-4 shadow-[0_8px_24px_rgba(0,0,0,0.07)] transition-transform duration-300 ease-out hover:-translate-y-1 sm:gap-6 sm:p-5"
            >
              <div
                className="relative aspect-[2/3] w-28 shrink-0 self-start overflow-hidden rounded-sm bg-white shadow-[0_8px_18px_rgba(0,0,0,0.18)] sm:w-36"
              >
                <Image
                  src={book.image}
                  alt={book.alt}
                  fill
                  sizes="(max-width: 640px) 112px, 144px"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="min-w-0 py-1">
                <h3 className="font-display text-xl leading-tight text-ink sm:text-2xl">
                  {book.title}
                </h3>
                <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-accent">
                  {book.author}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {book.note}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
