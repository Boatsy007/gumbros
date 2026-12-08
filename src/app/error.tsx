"use client";

import Link from "next/link";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="container-x flex min-h-[70svh] flex-col items-start justify-center py-24">
      <p className="eyebrow text-gum">Something went wrong</p>
      <h1 className="mt-4 text-headline font-extrabold [font-stretch:92%]">That one didn&rsquo;t catch.</h1>
      <p className="mt-4 max-w-md text-lg text-stone">Sorry, something went wrong loading this page. Give it another go.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn-primary">Try again</button>
        <Link href="/" className="btn-outline">Back to home</Link>
      </div>
    </main>
  );
}
