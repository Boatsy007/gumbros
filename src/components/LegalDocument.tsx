import { Fragment } from "react";
import { TBC, type Block, type LegalDoc } from "@/content/legal/types";

/** Highlights unfilled fields so they're easy to spot before approval. */
function Text({ children }: { children: string }) {
  const parts = children.split(TBC);
  return (
    <>
      {parts.map((p, i) => (
        <Fragment key={i}>
          {p}
          {i < parts.length - 1 && <mark className="rounded bg-ember/15 px-1 text-ember-deep">{TBC}</mark>}
        </Fragment>
      ))}
    </>
  );
}

function BlockView({ block }: { block: Block }) {
  if (Array.isArray(block)) {
    return (
      <ul className="list-disc space-y-2 pl-6 marker:text-ember">
        {block.map((li) => (
          <li key={li}><Text>{li}</Text></li>
        ))}
      </ul>
    );
  }
  return <p><Text>{block}</Text></p>;
}

export function LegalDocument({ doc, draft }: { doc: LegalDoc; draft: boolean }) {
  return (
    <article className="text-[1.0625rem] leading-relaxed text-ink">
      {draft && (
        <p role="note" className="mb-8 rounded-xl border border-ember/25 bg-ember/[0.06] px-5 py-4 text-[0.9375rem] text-ink">
          <strong className="font-semibold">Draft.</strong> This document is being finalised and may change before launch.
        </p>
      )}
      <p className="text-sm text-stone">Last updated {doc.updated}</p>
      <div className="mt-6 space-y-4">
        {doc.intro.map((b, i) => <BlockView key={i} block={b} />)}
      </div>
      {doc.sections.map((s) => (
        <section key={s.heading} className="mt-10">
          <h2 className="text-2xl font-bold tracking-tight text-charcoal">{s.heading}</h2>
          <div className="mt-4 space-y-4">
            {s.body.map((b, i) => <BlockView key={i} block={b} />)}
          </div>
        </section>
      ))}
    </article>
  );
}
