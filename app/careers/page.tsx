import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import { loadDescriptions } from "@/lib/job-descriptions";
import { CareersBoard } from "@/components/careers/careers-board";
import { PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Careers",
  description:
    "Explore engineering and non-technical roles at OrionTrustLabs and submit your CV for future opportunities.",
  path: "/careers",
});

async function PublishedRoles() {
  await connection();
  const { roles } = await loadDescriptions();
  return <CareersBoard key={JSON.stringify(roles.map(role => role.title))} careerRoles={roles} />;
}

export default function CareersPage() {
  return (
    <>
      <PageIntro
        path="/careers"
        eyebrow="Careers"
        title="Explore career opportunities."
        lede="OrionTrustLabs is early, and these are not open requisitions. Each area below is the kind of work the company expects to need. If your experience lines up, send an application. It is stored privately and read by the company."
      />
      <Suspense fallback={<p className="py-12 text-center">Loading roles…</p>}>
        <PublishedRoles />
      </Suspense>
    </>
  );
}
