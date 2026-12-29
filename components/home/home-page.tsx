import Link from "next/link";
import { ArchitectureExplorer } from "@/components/home/architecture-explorer";
import { ConsoleStudy } from "@/components/home/console-study";
import { BrandFilm } from "@/components/home/brand-film";
import Script from "next/script";
import { DetectedOs } from "@/components/home/detected-os";
import { ProtocolGraph } from "@/components/home/protocol-graph";
import { ContentSlider } from "@/components/ui/content-slider";
import { ClosingBand, Container } from "@/components/ui/primitives";
import { solutions } from "@/lib/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { ArrowRight, Download, Mail } from "lucide-react";
import { getServiceClient } from "@/lib/supabase/admin";
import { buttonVisibility, listDocuments } from "@/lib/documents";

const outcomes = [
  ["See the change", "Logs, state, and calls, kept in order so a new event is distinct from a replay."],
  ["Read it in context", "Roles, proxies, parameters, and dependencies attached to the contract that moved."],
  ["Hand it to operators", "A record of what changed, where, and why it is in scope for the team that runs the system."],
] as const;

const capabilities = [
  ["Real-time on-chain monitoring", "A continuous record of the contracts a team operates, not a periodic export after something has already failed."],
  ["Smart contract intelligence", "Implementation, ABI, proxy, and code hash kept beside the event. An address is not the explanation."],
  ["Protocol risk analysis", "Changes that can move funds, halt a market, or widen who is allowed to act, read against the protocol around them."],
  ["Transaction and event analytics", "A normalized stream a team can filter by the market, vault, signer, or method it actually runs."],
  ["Governance and permission monitoring", "Grants, queues, executions, and upgrades, including when they are split across contracts."],
  ["Security alerting", "Delivery of those records to the people already responsible for the system. Prediction is not the claim."],
] as const;

const principles = [
  ["Security by design", "Observation stays clear of secrets, signing, and custody."],
  ["Built to be observed", "Lag, gaps, and decode failures are part of the system, not an afterthought."],
  ["Modular by intent", "Ingestion, decoding, context, and delivery can change without a rewrite."],
  ["Open to inspection", "Schemas and the reason a signal fired can be read by the engineers who depend on them."],
  ["Made for production", "Reorgs, upgrades, and partial ABIs are the environment, not edge cases."],
  ["Worked on together", "Useful monitoring is revised with the teams who know the contracts."],
] as const;

const heroButton = "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";
const secondaryButton = heroButton + " border-line-strong bg-paper/70 text-ink hover:border-accent hover:bg-sand-2";

async function DocumentationButton() {
  await connection();
  const db = getServiceClient();
  if (!db) return null;
  const [visible, files] = await Promise.all([
    buttonVisibility(db).catch(() => false),
    listDocuments(db, "published").catch(() => null),
  ]);
  if (visible === false || !files?.length) return null;
  return (
    <a href="/download" download className={secondaryButton}>
      <Download size={16} aria-hidden />
      <span className="flex flex-col items-start leading-tight">
        Documentation ({files[0].name.slice(-3).toUpperCase()})
      </span>
    </a>
  );
}

export function HomePage() {
  const audiences = solutions.filter((item) => item.href !== "/solutions");

  return (
    <>
      <Script id="home-os-log">
        {`console.log("[Home] OS:", window.osCheck?.os ?? "Unknown");`}
      </Script>
      <section className="hero-stage">
        <div className="hero-dots" aria-hidden="true" />
        <div className="hero-wash" aria-hidden="true" />
        <Container className="relative grid items-center gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="rise lg:col-span-6">
            <p className="eyebrow">Blockchain infrastructure</p>
            <h1 className="mt-4 max-w-[15ch] text-[clamp(2.4rem,4.2vw,3.85rem)] leading-[1.05] font-medium tracking-[-0.038em] text-ink">
              Real-time blockchain security and protocol intelligence infrastructure.
            </h1>
            <p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-7 text-body">
              OrionTrustLabs is building infrastructure for continuous on-chain visibility, smart contract monitoring, and
              protocol-level security intelligence — designed for organizations operating in complex blockchain environments.
            </p>
            <div className="@container mt-8">
              <div className="flex flex-col gap-3 @min-[34rem]:flex-row">
                <Link href="/platform" className={heroButton + " border-transparent bg-ink text-navy hover:bg-accent-deep"}>
                  Explore platform <ArrowRight size={16} aria-hidden />
                </Link>
                <Link href="/contact" className={secondaryButton}>
                  <Mail size={16} aria-hidden /> Get in touch
                </Link>
                <Suspense fallback={null}><DocumentationButton /></Suspense>
              </div>
            </div>
          </div>
          <div className="rise lg:col-span-6" style={{ animationDelay: "0.12s" }}>
            <BrandFilm />
          </div>
        </Container>
        <Container className="relative pb-20">
          <ConsoleStudy />
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-16 md:py-24">
          <p className="eyebrow">Observation</p>
          <h2 className="mt-3 max-w-[18em] text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.03em] text-ink">
            A change is useful only after it is placed in the protocol around it.
          </h2>
          <div className="mt-10">
            <ProtocolGraph />
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="grid gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-4">
            <p className="eyebrow">Operating record</p>
            <h2 className="h-section mt-4">Three jobs, kept distinct.</h2>
          </div>
          <ol className="md:col-span-8">
            {outcomes.map(([title, text], index) => (
              <li key={title} className="grid gap-3 border-t border-line py-6 sm:grid-cols-[3.5rem_1fr]">
                <span className="font-mono text-[12px] text-muted">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.02em] text-ink">{title}</h3>
                  <p className="mt-2 max-w-[58ch] text-[15px] leading-7 text-body">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-y border-line bg-paper">
        <Container className="py-16 md:py-24">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Platform</p>
              <h2 className="h-section mt-4">What the infrastructure is being built to do.</h2>
              <p className="mt-4 max-w-[42ch] text-[15.5px] leading-7 text-body">
                Capabilities under development. Not a production service, and not a list of completed detections.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ContentSlider
                label="Capabilities"
                slides={capabilities.map(([title, text], index) => ({
                  id: `capability-${index + 1}`,
                  label: ["Monitoring", "Intelligence", "Risk", "Analytics", "Permissions", "Alerting"][index],
                  kicker: String(index + 1).padStart(2, "0"),
                  title,
                  content: <p>{text}</p>,
                }))}
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-navy">
        <Container className="py-16 md:py-24">
          <p className="eyebrow">Architecture</p>
          <h2 className="mt-3 max-w-[18em] text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.03em] text-ink">
            From chain data to an interface an engineer can operate.
          </h2>
          <div className="mt-10">
            <ArchitectureExplorer />
          </div>
        </Container>
      </section>

      <section className="border-t border-line">
        <Container className="py-16 md:py-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="max-w-[16em] text-[clamp(1.8rem,2.8vw,2.5rem)] leading-[1.15] font-medium tracking-[-0.03em] text-ink">
              Built around the systems teams already operate.
            </h2>
            <Link href="/solutions" className="shrink-0 text-sm text-accent-deep underline underline-offset-4">
              All solutions
            </Link>
          </div>
          <div className="mt-10">
            <ContentSlider
              label="Solutions"
              slides={audiences.map((item, index) => ({
                id: item.href,
                label: item.label,
                kicker: String(index + 1).padStart(2, "0"),
                title: item.label,
                content: <p>{item.description}</p>,
                href: item.href,
                action: "Read the note",
              }))}
            />
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-paper">
        <Container className="grid gap-12 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5">
            <p className="eyebrow">Constraints</p>
            <h2 className="h-section mt-4">Principles that constrain the build.</h2>
          </div>
          <div className="md:col-span-7">
            <ContentSlider
              label="Principles"
              slides={principles.map(([title, text], index) => ({
                id: `principle-${index + 1}`,
                label: title,
                kicker: String(index + 1).padStart(2, "0"),
                title,
                content: <p>{text}</p>,
              }))}
            />
          </div>
        </Container>
      </section>

      <ClosingBand
        eyebrow="Collaboration"
        title="Building reliable blockchain infrastructure together."
        text="Protocol teams, infrastructure providers, and engineering groups can work through monitoring in concrete terms: contracts, permissions, dependencies, and the operational record around them."
        href="/contact"
        action="Start a conversation"
      />
    </>
  );
}
