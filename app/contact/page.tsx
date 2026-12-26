import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { Container, PageIntro } from "@/components/ui/primitives";
import { inquiryCategories, site } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Contact OrionTrustLabs in Switzerland about the platform, engineering collaboration, partnerships, or careers.",
  path: "/contact",
});

const categoryNotes: Record<(typeof inquiryCategories)[number], string> = {
  "General Inquiry": "A question that does not fit the other paths.",
  "Technology Partnership": "A proposed engineering collaboration. The partnerships page has more context.",
  "Platform Inquiry": "A question about the infrastructure being built, including what is not available yet.",
  "Engineering Collaboration": "A concrete contract surface or technical problem to work through.",
  "Business Development": "A commercial conversation. The platform is still in development.",
  Careers: "An expression of interest. The careers form is the better path if you are attaching a CV.",
};

export const ensureStatic = "navigation";

export default function ContactPage() {
  return (
    <>
      <PageIntro
        path="/contact"
        eyebrow={`Contact · ${site.location}`}
        title="Write with the system you operate."
        lede="Tell us about your project, the networks you work with, and what you need to monitor. Our team reads each inquiry directly."
      />
      <Container className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-lg text-ink">Inquiry categories</h2>
          <ul className="mt-4 border-t border-line">
            {inquiryCategories.map((category) => (
              <li key={category} className="border-b border-line py-3">
                <p className="text-sm text-ink">{category}</p>
                <p className="mt-1 text-sm leading-6 text-body">{categoryNotes[category]}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 text-sm leading-6 text-body">
            <p className="font-mono text-[11px] tracking-[0.14em] text-muted uppercase">Location</p>
            <p className="mt-2 text-ink">{site.location}</p>
            {site.email ? (
              <p className="mt-3">
                <a className="text-accent-deep" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
            ) : null}
            {site.linkedin ? (
              <p className="mt-2">
                <a className="text-accent-deep" href={site.linkedin} rel="noreferrer">
                  LinkedIn
                </a>
              </p>
            ) : null}
          </div>
        </div>
        <div className="rounded-2xl border border-line bg-paper p-5 sm:p-7 lg:col-span-7">
          <ContactForm />
        </div>
      </Container>
    </>
  );
}
