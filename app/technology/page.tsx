import type { Metadata } from "next";
import { JsonRpcDemo } from "@/components/demos/json-rpc";
import { PermissionExplorer } from "@/components/demos/permission-explorer";
import { ContentSlider } from "@/components/ui/content-slider";
import { CodeFigure, Container, PageIntro } from "@/components/ui/primitives";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Technology",
  description:
    "How OrionTrustLabs approaches blockchain data ingestion, event processing, multi-chain observation, permissions, and API integration. Architectural notes, not a support matrix.",
  path: "/technology",
});

export const ensureStatic = "navigation";

export default function TechnologyPage() {
  return (
    <>
      <PageIntro
        path="/technology"
        eyebrow="Technology"
        title="Engineering notes for people who will have to operate this."
        lede="This page is written for CTOs, architects, and senior blockchain engineers. It describes how the infrastructure is being designed. Examples are illustrative. They are not benchmarks, and they are not a list of supported networks or completed integrations."
      />

      <Container className="py-14 lg:py-20">
        <ContentSlider
          label="Technology notes"
          slides={[
            {
              id: "ingestion",
              label: "Ingestion",
              kicker: "01",
              title: "Blockchain data ingestion and indexing",
              content: (
                <div className="space-y-4">
                  <p>
                    Ingestion is a cursor problem before it is an analytics problem. A source has a chain identity, a height,
                    and a position inside the block. The indexer has to be able to resume from that cursor, backfill a gap, and
                    say when the live head and the stored head disagree.
                  </p>
                  <p>
                    We treat logs, traces, and explicit state reads as different inputs. Logs are the cheapest signal and the
                    easiest to miss if a contract does not emit what operators need. State reads are more expensive and are
                    reserved for values that are not represented by a trustworthy event, such as a storage slot behind an
                    upgradeable proxy. Indexing both does not mean indexing everything. The scope is the contracts a team has
                    declared.
                  </p>
                </div>
              ),
            },
            {
              id: "events",
              label: "Events",
              kicker: "02",
              title: "Smart contract event processing",
              content: (
                <>
                  <p>
                    An event is a topic list plus data, meaningful only with an ABI and a block context. Processing means: filter
                    to the addresses in scope, decode with a versioned ABI, and emit a normalized record that still points at the
                    raw log. If decoding fails, the failure is kept. Dropping an undecoded log hides exactly the upgrade that
                    changed the ABI.
                  </p>
                  <CodeFigure
                    label="Solidity · event shape"
                    caption="A familiar access-control event. Shown as the kind of input the decoder has to accept, not as a monitored contract."
                    code={`event RoleGranted(
    bytes32 indexed role,
    address indexed account,
    address indexed sender
);`}
                  />
                  <CodeFigure
                    label="Normalized record"
                    caption="Illustrative. The chain field stays unspecified until a network is actually supported."
                    code={`{
  "kind": "role_granted",
  "chainId": null,
  "address": "0x…",
  "topics": ["0x…", "0x…role", "0x…account"],
  "decoded": {
    "role": "0x…",
    "account": "0x…",
    "sender": "0x…"
  },
  "blockNumber": "…",
  "logIndex": 4,
  "txHash": "0x…"
}`}
                  />
                </>
              ),
            },
            {
              id: "evm",
              label: "EVM",
              kicker: "03",
              title: "EVM-compatible infrastructure",
              content: (
                <div className="space-y-4">
                  <p>
                    The first execution model is the EVM: accounts, contract code, logs, and the common proxy patterns
                    (transparent, UUPS, beacon, diamond-style modules). That choice is about the shape of the data, not a claim
                    that every EVM network is connected.
                  </p>
                  <p>
                    EVM compatibility is also a source of false comfort. Opcode equivalence does not imply the same finality,
                    the same trace API, or the same behavior under reorg. Those differences sit in the source adapter, not in
                    the normalized record. The record should not leak a vendor’s JSON-RPC dialect past the adapter.
                  </p>
                </div>
              ),
            },
            {
              id: "multichain",
              label: "Multi-chain",
              kicker: "04",
              title: "Multi-chain architecture",
              content: (
                <p>
                  Multiple chains are multiple cursors. A transfer that begins on one network and is represented on another is
                  two observations plus a correlation key the protocol defines — a message id, a nonce, a shared identifier —
                  not a single magical transaction. The architecture keeps chain identity on every record and refuses to merge
                  histories that do not share a key. Finality assumptions are per source. A fast chain does not get to mark a
                  slow chain’s record as settled.
                </p>
              ),
            },
            {
              id: "permissions",
              label: "Permissions",
              kicker: "05",
              title: "Contract state and permission monitoring",
              content: (
                <>
                  <div className="space-y-4">
                    <p>
                      Permissions are state. Some of that state is announced by events such as <span className="font-mono text-[0.92em]">RoleGranted</span>,{" "}
                      <span className="font-mono text-[0.92em]">OwnershipTransferred</span>, or a timelock’s{" "}
                      <span className="font-mono text-[0.92em]">CallScheduled</span>. Some of it is only visible by reading storage
                      or by following an implementation pointer. A monitor that trusts events alone will miss a proxy upgrade
                      that does not emit, and a monitor that re-reads all storage will drown.
                    </p>
                    <p>
                      The design is selective. Declared roles, owners, implementation slots, and a small set of parameters are
                      read on a cadence and also checked when a related event arrives. Disagreement between the event stream and
                      the read is itself a signal: either the ABI is wrong, the event was missed, or the state changed through a
                      path that was not modeled.
                    </p>
                  </div>
                  <PermissionExplorer />
                </>
              ),
            },
            {
              id: "realtime",
              label: "Real time",
              kicker: "06",
              title: "Real-time event-driven systems",
              content: (
                <p>
                  “Real time” here means the pipeline is driven by arrivals — a new head, a log, a trace — rather than by a
                  nightly batch. It does not mean a latency number. Confirmation is a separate, explicit stage. A record can be
                  visible while still reversible. Downstream alerting should be able to wait for a confirmation depth the team
                  chooses, and that depth will differ by chain. Idempotency keys are the chain identity of the source record,
                  so a replayed head does not create a second alert.
                </p>
              ),
            },
            {
              id: "risk",
              label: "Risk",
              kicker: "07",
              title: "Risk intelligence pipelines",
              content: (
                <p>
                  After a record is normalized and confirmed to the required depth, a second stage applies protocol context.
                  Rules are boring on purpose: this role is in the admin set, this implementation hash changed, this parameter
                  left an allowed range, this dependency address is new. Each match stores the rule id and the inputs. If a
                  rule is later found to be wrong, historical matches can be reinterpreted without pretending the original
                  match did not happen.
                </p>
              ),
            },
            {
              id: "api",
              label: "API",
              kicker: "08",
              title: "API-based integration",
              content: (
                <>
                  <p>
                    The integration surface is a read API and, later, a notification channel that carries the same object. Teams
                    should not have to scrape a user interface. The object is versioned. Adding a field is compatible; changing
                    the meaning of <span className="font-mono text-[0.92em]">kind</span> is not. There is no public base URL
                    today. The sketch is here so the contract can be discussed before it is frozen.
                  </p>
                  <CodeFigure
                    label="Idempotency key"
                    caption="A stable identity for a log. Retries use the same key."
                    code={`key = chainId + ":" + txHash + ":" + logIndex`}
                  />
                  <JsonRpcDemo />
                </>
              ),
            },
            {
              id: "observability",
              label: "Observability",
              kicker: "09",
              title: "Infrastructure observability",
              content: (
                <div className="space-y-4">
                  <p>The pipeline has to expose its own health with the same seriousness it applies to protocols:</p>
                  <ul className="list-disc space-y-2 pl-5">
                    <li>Lag between the source head and the last checkpoint.</li>
                    <li>Gaps that have been detected and not yet backfilled.</li>
                    <li>Decode failures, grouped by address and ABI version.</li>
                    <li>Rule matches and delivery failures, as counts of work — not as a vanity uptime figure.</li>
                  </ul>
                  <p>
                    These are internal operational signals. They are not customer-facing statistics, and none are published
                    because the system is not in production.
                  </p>
                </div>
              ),
            },
            {
              id: "integrity",
              label: "Integrity",
              kicker: "10",
              title: "Security and data integrity",
              content: (
                <div className="space-y-4">
                  <p>
                    The observation path does not hold signing keys and does not custody assets. Read credentials for chain
                    data are separate from anything that could submit a transaction. Ingested records keep their source
                    identity so they can be re-fetched and compared. ABI documents are versioned; a silent ABI swap is treated
                    as a change of interpretation, not a formatting detail.
                  </p>
                  <p>
                    Personal data is not part of the chain pipeline. Contact details, partnership inquiries, and CVs collected
                    through this website are stored apart from chain data, with access limited to server-side credentials. See
                    the Privacy Policy for that processing.
                  </p>
                </div>
              ),
            },
          ]}
        />
      </Container>
    </>
  );
}
