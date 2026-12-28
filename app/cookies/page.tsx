import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Cookie Policy",
  description: "OrionTrustLabs does not use advertising or analytics cookies on this website.",
  path: "/cookies",
});

export const ensureStatic = "navigation";

export default function CookiesPage() {
  return (
    <Container className="py-14 md:py-20">
      <p className="eyebrow">Legal</p>
      <h1 className="h-page mt-4">Cookie Policy</h1>
      <div className="mt-6 max-w-[72ch]">
        <div className="prose-article mt-8">
          <p>
            Public page views are recorded automatically. Page analytics does not use cookies or browser storage.
          </p>
          <p>
            Forms are submitted to the site itself. They do not drop a tracking cookie. Rate limiting keeps a short-lived
            counter in server memory and does not store it in the browser. The hosting provider may record ordinary
            connection logs, which are described in the <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <p>
            Analytics uses no visitor ID or tracking cookie. A separate sign-in cookie keeps administrators signed in.
          </p>
        </div>
      </div>
    </Container>
  );
}
