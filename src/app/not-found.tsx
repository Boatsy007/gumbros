import Link from "next/link";
import { SimplePage } from "@/components/SimplePage";

export default function NotFound() {
  return (
    <SimplePage eyebrow="404" title="This page has gone up in smoke.">
      <p>We couldn&rsquo;t find what you were looking for.</p>
      <div className="pt-4"><Link href="/" className="btn-dark">Back to home</Link></div>
    </SimplePage>
  );
}
