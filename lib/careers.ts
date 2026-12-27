import { interestAreas, type InterestArea } from "@/lib/site";

export type CareerFigure = "cursor" | "contract" | "ingest" | "record" | "signal" | "ops" | "boundary" | "path"
  | "partnerships" | "communications" | "operations" | "recruiting"
  | "success" | "design" | "finance" | "compliance";

export type CareerRole = {
  title: InterestArea;
  summary: string;
  work: string;
  focus: readonly string[];
  background: string;
  figure: CareerFigure;
};

export type ManagedRole = Omit<CareerRole, "title"> & {
  title: string;
  category: "technical" | "non-technical";
  is_visible: boolean;
};

export const careerRoles: readonly CareerRole[] = [
  {
    title: "Senior Blockchain Engineer",
    summary: "Turns a public chain into a record the pipeline can trust.",
    work: "This work sits on the boundary between chain data and the operational record: logs, traces, blocks, and the cursor that says what has already been seen. Reorgs, a stalled subscription, and a gap between the live head and a backfill are the ordinary cases. The first environments in the design are EVM-compatible, because that is where the pipeline starts, not because a list of networks has been finished.",
    focus: [
      "Identify a log so a retry does not count it twice.",
      "Define what “caught up” means when the head moves and recent history can be rewritten.",
      "Keep the difference between a live subscription and a backfill visible.",
    ],
    background:
      "People who have built or operated indexers, nodes, or protocol infrastructure. Writing application contracts alone is a different area on this page.",
    figure: "cursor",
  },
  {
    title: "Smart Contract Engineer",
    summary: "Reads an upgrade path and says which change is operationally meaningful.",
    work: "Monitoring starts from contracts that already exist. The work is to read implementations, proxies, admin roles, and parameters, then turn that reading into a surface the pipeline can watch. An address by itself is not the explanation. The implementation, the ABI, and the authority behind it are.",
    focus: [
      "Separate a new implementation from a new authority.",
      "Name the roles, guardians, and functions that can move funds or halt a market.",
      "Record the external contracts a protocol actually trusts.",
    ],
    background:
      "Solidity, and comfort with the upgrade patterns used in live systems. This is not an audit retainer and not a bug-bounty desk.",
    figure: "contract",
  },
  {
    title: "Blockchain Infrastructure Engineer",
    summary: "Keeps ingestion honest when the network is not.",
    work: "The machinery under the cursor: subscriptions, backfill, checkpoints, and a way to say that the pipeline itself is late or blind. A silent gap is treated as a defect. Storage and replay have to stay cheap enough that a reorganization can be processed again.",
    focus: [
      "Make a stalled websocket a visible failure.",
      "Join a backfill to the live head without hiding the seam.",
      "Keep checkpoints that can be rewound when recent history changes.",
    ],
    background:
      "Engineers who have run data pipelines, indexers, or chain-access infrastructure, and who have had to explain a gap after the fact.",
    figure: "ingest",
  },
  {
    title: "Backend Engineer",
    summary: "Turns a decoded event into a record another engineer can read.",
    work: "Services that store normalized records and expose them through a stable read interface. The alerting path and the read path have to use the same record, or they will drift. A sketch of that read exists on the platform page. The endpoint is not deployed.",
    focus: [
      "Address a record by chain, transaction, and log or trace index.",
      "Keep the schema something an integrating engineer can inspect.",
      "Design pagination and filters around the market, vault, signer, or method a team actually runs.",
    ],
    background:
      "Service and data engineers. The work is the record and the read interface, not a dashboard built for its own sake.",
    figure: "record",
  },
  {
    title: "Security Research Engineer",
    summary: "Decides which permission change is worth a signal, and can write the reason.",
    work: "Permission models, failure modes, and signals that say why they fired. “Risk” here means a change that can move assets, halt a market, or widen who is allowed to act. Prediction is not the claim. An explainable classification, which a protocol team can correct, is.",
    focus: [
      "Classify authority, behavior, composition, and unexpected movement.",
      "Write the reason beside the signal, including the rule that matched.",
      "Leave room for the team that ships the contracts to say the model is wrong.",
    ],
    background:
      "People who have studied admin paths, upgrades, and incident write-ups. This is not a bounty program and it does not publish findings the company has not made.",
    figure: "signal",
  },
  {
    title: "DevOps and Infrastructure Engineer",
    summary: "Makes the pipeline as observable as the chains it watches.",
    work: "How ingestion, processing, and delivery are deployed, observed, and recovered. Lag, a failed decode, and a failed delivery are part of the system. The monitor stays clear of secrets, signing, and custody. No specific cloud or region is claimed as already chosen.",
    focus: [
      "Surface lag and decode failure in the same way a protocol event is surfaced.",
      "Recover after a stall, including how far the cursor has to rewind.",
      "Keep deployment boundaries from becoming a path that can sign.",
    ],
    background:
      "Engineers who have run production services and treated their own failure modes as part of the product. Familiarity with a particular vendor is not the requirement.",
    figure: "ops",
  },
  {
    title: "Technical Architect",
    summary: "Holds the boundaries so a new contract surface does not become a new platform.",
    work: "The lines between sources, decoding, protocol models, and the teams who will depend on the record. Ingestion, interpretation, and delivery should be able to change without a rewrite. The company is early. There is no existing team sitting under this work.",
    focus: [
      "Decide what belongs in ingestion, what belongs in interpretation, and what stays with the protocol team.",
      "Keep interfaces replaceable without throwing away the record.",
      "Refuse scope that would turn the monitor into a signer, a custodian, or a general analytics suite.",
    ],
    background:
      "Architects who have shipped systems other engineers had to operate. The useful evidence is a boundary you kept, not a diagram of a platform that was never built.",
    figure: "boundary",
  },
  {
    title: "General engineering interest",
    summary: "For experienced engineers whose work does not sit in the list above.",
    work: "Send the note if you have built something adjacent: chain data, contract systems, security review, or the operational tooling around them. It is read by the company. It is not scored by an automated screen, and it is not a claim that a seat exists.",
    focus: [
      "Say what you have actually shipped.",
      "Say which problem on this page you have already met.",
      "Attach a CV. A long narrative is optional.",
    ],
    background: "Experience that is specific. Interest by itself is not the fit.",
    figure: "path",
  },
  {
    title: "Partnerships Manager",
    summary: "Build relationships with protocol teams and infrastructure providers.",
    work: "Guide a potential partnership from the first conversation through a joint pilot.",
    focus: [
      "Interview partners about gaps in their monitoring process.",
      "Agree on a pilot scope and how both teams will measure success.",
      "Review results with partners and document next steps.",
    ],
    background: "You have managed B2B partnerships and coordinated pilots across organizations.",
    figure: "partnerships",
  },
  {
    title: "Marketing and Communications Specialist",
    summary: "Explain blockchain security research to business audiences.",
    work: "Work with researchers to publish accurate, accessible updates.",
    focus: [
      "Interview engineers and turn their findings into articles.",
      "Check product claims with the people who built each feature.",
      "Use reader feedback to plan future publications.",
    ],
    background: "You have edited complex material for readers outside the field.",
    figure: "communications",
  },
  {
    title: "Operations Coordinator",
    summary: "Keep vendor, purchasing and team workflows on schedule.",
    work: "Make routine company processes easy for a growing team to follow.",
    focus: [
      "Track vendor renewals, invoices and approval deadlines.",
      "Maintain onboarding checklists and internal guides.",
      "Identify recurring delays and simplify handoffs.",
    ],
    background: "You have coordinated daily operations for a small team and handled confidential records.",
    figure: "operations",
  },
  {
    title: "Talent Acquisition Specialist",
    summary: "Help teams define hiring needs and guide candidates through interviews.",
    work: "Coordinate recruiting from the initial role brief to candidate follow-up.",
    focus: [
      "Write role descriptions with hiring managers.",
      "Coordinate interviews and communicate timelines to candidates.",
      "Organize structured feedback and protect candidate information.",
    ],
    background: "You have managed recruiting processes and candidate communications.",
    figure: "recruiting",
  },
  {
    title: "Customer Success Manager",
    summary: "Help customers fit security alerts into their daily routines.",
    work: "Guide teams through onboarding and follow up on how they use alerts.",
    focus: [
      "Agree with each customer on who reviews alerts and when.",
      "Run onboarding sessions using scenarios from the customer’s workflow.",
      "Bring recurring questions to the product team with concrete examples.",
    ],
    background: "You have helped business customers adopt software across multiple teams.",
    figure: "success",
  },
  {
    title: "Product Designer",
    summary: "Design dashboards that help analysts decide what to investigate first.",
    work: "Observe how analysts review incidents and test designs with them.",
    focus: [
      "Map the steps from receiving an alert to reviewing the evidence.",
      "Prototype ways to show severity and uncertainty without relying on color alone.",
      "Test whether analysts can find the source of a flagged event.",
    ],
    background: "Your portfolio shows how user research shaped a complex interface.",
    figure: "design",
  },
  {
    title: "Financial Analyst",
    summary: "Forecast operating costs and explain changes in spending.",
    work: "Help teams understand how infrastructure and hiring decisions affect the budget.",
    focus: [
      "Compare monthly spending with forecasts and explain significant differences.",
      "Model how data volume affects infrastructure costs.",
      "Prepare budget scenarios for hiring and vendor renewals.",
    ],
    background: "You have built financial models and explained their assumptions to budget owners.",
    figure: "finance",
  },
  {
    title: "Compliance Specialist",
    summary: "Coordinate customer reviews and keep compliance records current.",
    work: "Connect customer requirements with evidence of how the company operates.",
    focus: [
      "Gather evidence for customer due diligence questionnaires.",
      "Track policy reviews, owners and deadlines.",
      "Work with legal and security teams to resolve gaps in documentation.",
    ],
    background: "You have coordinated audits or compliance reviews for a software company.",
    figure: "compliance",
  },
];

const titles = new Set<string>(interestAreas);
if (careerRoles.length !== interestAreas.length || careerRoles.some((role) => !titles.has(role.title))) {
  throw new Error("Career roles must match the position list used by the application form.");
}
