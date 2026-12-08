import { RichText } from "./Prose";
import { Plus } from "lucide-react";
import { faqs } from "@/content/faq";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-y">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-heading" eyebrow="FAQ" title="Questions, answered." />
        </div>
        <div className="reveal border-t border-charcoal/12 lg:col-span-7 lg:col-start-6">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-charcoal/12">
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-semibold tracking-tight transition-colors hover:text-ember sm:text-xl">
                {f.q}
                <Plus className="faq-icon size-5 shrink-0 text-charcoal transition-transform duration-300" aria-hidden />
              </summary>
              <p className="max-w-2xl pb-8 text-[1.0625rem] leading-relaxed text-stone"><RichText>{f.a}</RichText></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
