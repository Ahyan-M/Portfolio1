import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      className="bg-surface px-6 pb-16 pt-0 md:px-10 md:pb-20 md:pt-4 lg:px-16"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-content">
        <SectionHeading
          eyebrow="03 — Education"
          title="What I’m learning"
          id="education-heading"
        />

        <Reveal delay={0.1}>
          <article className="mt-12 grid gap-8 rounded-2xl border border-border bg-canvas p-6 md:grid-cols-[1fr_auto] md:items-end md:p-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                Ontario Tech University · Oshawa, Ontario
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold text-ink">
                B.S. in Computer Science
              </h3>
              <p className="mt-2 text-muted">Expected graduation: May 2028</p>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
                Technical focus areas: data structures and algorithms, objects
                and design, computer organization, API integrations, and
                object-oriented programming.
              </p>
            </div>
            <p className="font-display text-4xl font-semibold text-accent">
              3.55<span className="text-xl text-muted"> / 4.3 GPA</span>
            </p>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
