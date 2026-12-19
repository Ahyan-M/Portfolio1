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

        <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-4 sm:gap-x-8">
          {readingBooks.map((book, index) => (
            <article key={book.id} className="group">
              <div
                className="relative aspect-[3/4] overflow-hidden rounded-sm border border-border/70 p-3 shadow-[0_10px_25px_rgba(0,0,0,0.12)] transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:p-5"
                style={{ backgroundColor: book.cover, color: book.ink }}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-2 border border-current/20 sm:inset-3"
                />
                <div className="relative flex h-full flex-col items-center justify-between py-3 text-center sm:py-5">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] opacity-70">
                    Reading · {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-xl italic leading-tight sm:text-2xl">
                      {book.title}
                    </h3>
                    <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.14em] opacity-75">
                      {book.author}
                    </p>
                  </div>
                  <span
                    aria-hidden
                    className="h-px w-8 bg-current opacity-50"
                  />
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {book.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
