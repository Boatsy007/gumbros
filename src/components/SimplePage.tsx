import { Footer } from "./Footer";
import { Header } from "./Header";

export function SimplePage({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main" className="section-y">
        <div className="container-x max-w-4xl">
          <p className="eyebrow text-gum">{eyebrow}</p>
          <h1 className="mt-5 text-headline font-extrabold text-balance [font-stretch:92%]">{title}</h1>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
