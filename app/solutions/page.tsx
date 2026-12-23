import type { Metadata } from "next";
import Link from "next/link";
import { ContentSlider } from "@/components/ui/content-slider";
import { Container, PageIntro } from "@/components/ui/primitives";
import { solutions } from "@/lib/navigation";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Solutions",
  description:
    "How OrionTrustLabs approaches monitoring problems for DeFi protocols, digital asset platforms, infrastructure providers, tokenization, and engineering teams.",
  path: "/solutions",
});

const rows = [
  {
    href: "/solutions/defi-protocols",
    title: "DeFi protocols",
    concern: "Admin paths, parameters, oracles, and external protocols change underneath a market that is already live.",
    use: "A record of those changes, tied to the contracts the protocol team actually ships.",
  },
  {
    href: "/solutions/digital-asset-platforms",
    title: "Digital asset platforms",
    concern: "Assets move across wallets, venues, and contracts. The operational question is whether the path was expected.",
    use: "Context around movement and control changes, without taking custody of the asset.",
  },
  {
    href: "/solutions/blockchain-infrastructure",
    title: "Blockchain infrastructure",
    concern: "Node, RPC, and data providers sit upstream of other people’s systems and still need their own view of dependency risk.",
    use: "An observation layer that stays beside the operator’s stack rather than replacing it.",
  },
  {
    href: "/solutions/tokenization",
    title: "Tokenization and real-world assets",
    concern: "Permissioned assets have issuance, eligibility, administration, and redemption events that are easy to treat as a side system.",
    use: "Monitoring points along that lifecycle. Not a legal or compliance determination.",
  },
  {
    href: "/solutions/web3-engineering",
    title: "Web3 engineering teams",
    concern: "The contracts are understood by the people who wrote them, and poorly described by a generic watcher.",
    use: "A collaboration on signals and interfaces, scoped to a real surface.",
  },
];

export const ensureStatic = "navigation";

export default function SolutionsPage() {
  return (
    <>
      <PageIntro
        path="/solutions"
        eyebrow="Solutions"
        title="Different operators, the same missing record."
        lede="The audiences below do not need the same dashboard. They need a reliable account of on-chain change in the systems they already run. These pages describe that problem and the infrastructure being built toward it. They are not case studies, and they are not a list of deployments."
      />
      <Container className="py-14 md:py-20">
        <ContentSlider
          label="Audiences"
          slides={rows.map((row, index) => ({
            id: row.href,
            label: row.title,
            kicker: String(index + 1).padStart(2, "0"),
            title: row.title,
            content: (
              <div className="space-y-4">
                <p>{row.concern}</p>
                <p className="text-ink">{row.use}</p>
              </div>
            ),
            href: row.href,
            action: "Read the note",
          }))}
        />
        <p className="mt-8 text-sm text-muted">
          Navigation also lists these under{" "}
          <Link href={solutions[0].href} className="text-accent-deep">
            Solutions
          </Link>
          .
        </p>
      </Container>
    </>
  );
}
