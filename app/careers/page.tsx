import type { Metadata } from "next";
import { CareersBoard } from "@/components/careers/careers-board";
import { PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Careers",
  description:
    "Explore engineering and non-technical roles at OrionTrustLabs and submit your CV for future opportunities.",
  path: "/careers",
});

export const ensureStatic = "navigation";

export default function CareersPage() {
  return (
    <>
      <PageIntro
        path="/careers"
        eyebrow="Careers"
        title="Engineering and non-technical roles."
        lede="OrionTrustLabs is early, and these are not open requisitions. Each area below is the kind of work the company expects to need. If your experience lines up, send an application. It is stored privately and read by the company."
      />
      <CareersBoard />
    </>
  );
}
