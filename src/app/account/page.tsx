import type { Metadata } from "next";
import Link from "next/link";
import { SimplePage } from "@/components/SimplePage";

export const metadata: Metadata = {
  title: "Account",
  robots: { index: false, follow: false },
  alternates: { canonical: "/account" },
};

export default function AccountPage() {
  return (
    <SimplePage eyebrow="Account" title="Customer accounts are coming soon.">
      <p>
        Soon you&rsquo;ll be able to sign in to manage your weekly plan, your Gum Club membership and your deliveries.
        There&rsquo;s nothing to sign in to just yet.
      </p>
      <div className="pt-4">
        <Link href="/" className="btn-dark">Back to home</Link>
      </div>
    </SimplePage>
  );
}
