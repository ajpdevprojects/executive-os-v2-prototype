import type {
  Commitment,
  Decision,
  JobRun,
  Meeting,
  Person,
  Project,
  Proposal,
} from "./types";

/**
 * Fixed anchor instant, not live Date.now(). Every relative date below is
 * derived from this constant so server- and client-rendered output match
 * exactly (no hydration mismatch) and so screenshots are reproducible.
 */
export const NOW = new Date("2026-07-27T09:30:00-07:00");

const h = (n: number) => new Date(NOW.getTime() + n * 3_600_000);
const d = (n: number) => new Date(NOW.getTime() + n * 86_400_000);

export const people: Person[] = [
  { id: "p-arvin", displayName: "Arvin Judd", email: "arvin@company.com", isInternal: true, roleTitle: "Executive Assistant", vipTier: null, timezone: "America/Los_Angeles" },
  { id: "p-cto", displayName: "Dana Whitfield", email: "dana@company.com", isInternal: true, roleTitle: "Chief Technology Officer", vipTier: "cto", timezone: "America/Los_Angeles" },
  { id: "p-marcus", displayName: "Marcus Ellery", email: "marcus@company.com", isInternal: true, roleTitle: "VP Engineering", vipTier: null, timezone: "America/New_York" },
  { id: "p-priya", displayName: "Priya Nandakumar", email: "priya@company.com", isInternal: true, roleTitle: "Director of Platform", vipTier: null, timezone: "America/Los_Angeles" },
  { id: "p-tomas", displayName: "Tomas Reyes", email: "tomas@vendorco.com", isInternal: false, roleTitle: "Account Director, VendorCo", vipTier: null, timezone: "America/Chicago" },
  { id: "p-lin", displayName: "Lin Osei", email: "lin@company.com", isInternal: true, roleTitle: "Staff Engineer", vipTier: null, timezone: "Europe/London" },
  { id: "p-fiona", displayName: "Fiona Marsh", email: "fiona@clientco.com", isInternal: false, roleTitle: "VP Product, ClientCo", vipTier: null, timezone: "America/New_York" },
];

const byId = (id: string) => people.find((p) => p.id === id)!;
export const personName = (id: string | null) => (id ? byId(id).displayName : null);

export const projects: Project[] = [
  {
    id: "proj-payments",
    name: "Payments Platform Migration",
    client: "Internal",
    status: "at_risk",
    summary: "Migrating legacy billing off the deprecated processor before the Q3 sunset deadline.",
    stakeholderPersonIds: ["p-cto", "p-marcus", "p-priya"],
    openCommitmentCount: 6,
    openDecisionCount: 2,
  },
  {
    id: "proj-clientco",
    name: "ClientCo Platform Rollout",
    client: "ClientCo",
    status: "on_track",
    summary: "Phase 2 rollout of the integration platform for ClientCo's enterprise tier.",
    stakeholderPersonIds: ["p-cto", "p-fiona", "p-lin"],
    openCommitmentCount: 4,
    openDecisionCount: 1,
  },
  {
    id: "proj-vendor",
    name: "VendorCo Contract Renewal",
    client: "VendorCo",
    status: "blocked",
    summary: "Renewal blocked on security review sign-off; VendorCo pushing for a decision this week.",
    stakeholderPersonIds: ["p-cto", "p-tomas"],
    openCommitmentCount: 3,
    openDecisionCount: 1,
  },
];

export const meetings: Meeting[] = [
  {
    id: "m-standup",
    title: "Eng Leadership Sync",
    purpose: "Weekly leadership sync — platform status, blockers, hiring.",
    state: "scheduled",
    startsAt: h(1.5),
    endsAt: h(2),
    closedAt: null,
    attendeePersonIds: ["p-cto", "p-marcus", "p-priya"],
    notes: null,
    summary: null,
    readiness: [
      { kind: "prep_deficit", detail: "No agenda notes captured yet — starts in 90 minutes." },
    ],
    v2_projectId: "proj-payments",
  },
  {
    id: "m-vendorco",
    title: "VendorCo Renewal Call",
    purpose: "Contract renewal terms and security review status.",
    state: "scheduled",
    startsAt: h(4),
    endsAt: h(5),
    closedAt: null,
    attendeePersonIds: ["p-cto", "p-tomas"],
    notes: null,
    summary: null,
    readiness: [
      { kind: "conflict", detail: "Overlaps the tail end of the Eng Leadership Sync by 15 minutes on Dana's calendar." },
      { kind: "travel_gap", detail: "Only 10 minutes between the prior on-site meeting and this call." },
    ],
    v2_projectId: "proj-vendor",
  },
  {
    id: "m-clientco-review",
    title: "ClientCo Quarterly Business Review",
    purpose: "Present Phase 2 rollout status and Q4 roadmap.",
    state: "prepped",
    startsAt: d(1),
    endsAt: h(25),
    closedAt: null,
    attendeePersonIds: ["p-cto", "p-fiona", "p-lin"],
    notes: "Deck finalized. Fiona flagged wanting SLA numbers up front.",
    summary: null,
    readiness: [],
    v2_projectId: "proj-clientco",
  },
  {
    id: "m-payments-retro",
    title: "Payments Migration Checkpoint",
    purpose: "Cutover readiness review.",
    state: "notes_captured",
    startsAt: h(-26),
    endsAt: h(-25),
    closedAt: null,
    attendeePersonIds: ["p-cto", "p-marcus"],
    notes: "Marcus confirmed staging soak test passed. One open item: rollback runbook needs a second reviewer.",
    summary: null,
    readiness: [],
    v2_projectId: "proj-payments",
  },
  {
    id: "m-1-1-dana",
    title: "Weekly 1:1 — Dana",
    purpose: "Standing weekly sync.",
    state: "closed",
    startsAt: h(-98),
    endsAt: h(-97.5),
    closedAt: h(-97.4),
    attendeePersonIds: ["p-cto"],
    notes: "Discussed hiring plan for platform team, VendorCo renewal risk, board prep timeline.",
    summary: "Agreed: prioritize VendorCo security review this week; hold hiring req until Q3 budget confirmed.",
    readiness: [],
    v2_projectId: null,
  },
  {
    id: "m-board-prep",
    title: "Board Deck Prep",
    purpose: "Review board materials before Thursday's meeting.",
    state: "scheduled",
    startsAt: d(2.3),
    endsAt: d(2.4),
    closedAt: null,
    attendeePersonIds: ["p-cto"],
    notes: null,
    summary: null,
    readiness: [],
    v2_projectId: null,
  },
];

export const commitments: Commitment[] = [
  { id: "c-1", kind: "escalation", state: "open", priority: "p1", title: "VendorCo security review sign-off", detail: "Legal and security both need to sign off before Thursday's renewal call.", ownerPersonId: "p-cto", requesterPersonId: "p-tomas", dueAt: h(3), nextNudgeAt: h(1), completedAt: null, sensitivity: "confidential", meetingId: "m-vendorco", v2_projectId: "proj-vendor" },
  { id: "c-2", kind: "cto_promise", state: "open", priority: "p1", title: "Send ClientCo the SLA numbers before the QBR", detail: null, ownerPersonId: "p-cto", requesterPersonId: "p-fiona", dueAt: d(1), nextNudgeAt: h(20), completedAt: null, sensitivity: "normal", meetingId: "m-clientco-review", v2_projectId: "proj-clientco" },
  { id: "c-3", kind: "waiting_on", state: "waiting", priority: "p2", title: "Rollback runbook — second reviewer", detail: "Waiting on Lin to review before cutover sign-off.", ownerPersonId: "p-lin", requesterPersonId: "p-marcus", dueAt: d(2), nextNudgeAt: d(1), completedAt: null, sensitivity: "normal", meetingId: "m-payments-retro", v2_projectId: "proj-payments" },
  { id: "c-4", kind: "task", state: "open", priority: "p2", title: "Draft board deck talking points on platform migration", detail: null, ownerPersonId: "p-arvin", requesterPersonId: "p-cto", dueAt: d(2), nextNudgeAt: d(1.5), completedAt: null, sensitivity: "confidential", meetingId: null, v2_projectId: "proj-payments" },
  { id: "c-5", kind: "follow_up", state: "open", priority: "p3", title: "Check in with Priya on platform team hiring req", detail: null, ownerPersonId: "p-arvin", requesterPersonId: "p-cto", dueAt: d(3), nextNudgeAt: d(3), completedAt: null, sensitivity: "confidential", meetingId: "m-1-1-dana", v2_projectId: null },
  { id: "c-6", kind: "escalation", state: "blocked", priority: "p1", title: "Payments processor contract — legal blocked on redlines", detail: "Legal hasn't returned redlines in 6 days.", ownerPersonId: "p-cto", requesterPersonId: null, dueAt: h(-4), nextNudgeAt: h(2), completedAt: null, sensitivity: "restricted", meetingId: null, v2_projectId: "proj-payments" },
  { id: "c-7", kind: "task", state: "inbox", priority: "p2", title: "Follow up with Tomas on VendorCo pricing tier", detail: "Captured from hallway conversation after standup.", ownerPersonId: null, requesterPersonId: null, dueAt: null, nextNudgeAt: null, completedAt: null, sensitivity: "normal", meetingId: null, v2_projectId: "proj-vendor" },
  { id: "c-8", kind: "task", state: "inbox", priority: "p3", title: "Book travel for the SF offsite", detail: null, ownerPersonId: null, requesterPersonId: null, dueAt: null, nextNudgeAt: null, completedAt: null, sensitivity: "normal", meetingId: null, v2_projectId: null },
  { id: "c-9", kind: "waiting_on", state: "waiting", priority: "p2", title: "ClientCo — waiting on signed MSA amendment", detail: null, ownerPersonId: "p-fiona", requesterPersonId: "p-cto", dueAt: d(4), nextNudgeAt: d(2), completedAt: null, sensitivity: "normal", meetingId: null, v2_projectId: "proj-clientco" },
  { id: "c-10", kind: "task", state: "open", priority: "p3", title: "Update onboarding doc for new platform hires", detail: null, ownerPersonId: "p-priya", requesterPersonId: null, dueAt: d(6), nextNudgeAt: d(5), completedAt: null, sensitivity: "normal", meetingId: null, v2_projectId: null },
  { id: "c-11", kind: "cto_promise", state: "done", priority: "p2", title: "Reply to Marcus on staging soak test go-ahead", detail: null, ownerPersonId: "p-cto", requesterPersonId: "p-marcus", dueAt: h(-30), nextNudgeAt: null, completedAt: h(-27), sensitivity: "normal", meetingId: "m-payments-retro", v2_projectId: "proj-payments" },
  { id: "c-12", kind: "follow_up", state: "done", priority: "p3", title: "Send recap notes from Eng Leadership Sync", detail: null, ownerPersonId: "p-arvin", requesterPersonId: null, dueAt: h(-96), nextNudgeAt: null, completedAt: h(-95), sensitivity: "normal", meetingId: null, v2_projectId: null },
  { id: "c-13", kind: "task", state: "open", priority: "p1", title: "Confirm board meeting room + AV for Thursday", detail: null, ownerPersonId: "p-arvin", requesterPersonId: "p-cto", dueAt: d(2.2), nextNudgeAt: d(1.8), completedAt: null, sensitivity: "normal", meetingId: "m-board-prep", v2_projectId: null },
  { id: "c-14", kind: "escalation", state: "open", priority: "p2", title: "Platform team hiring req — needs budget confirmation", detail: null, ownerPersonId: "p-cto", requesterPersonId: "p-priya", dueAt: d(5), nextNudgeAt: d(3), completedAt: null, sensitivity: "confidential", meetingId: "m-1-1-dana", v2_projectId: null },
];

export const decisions: Decision[] = [
  { id: "dec-1", title: "Approve VendorCo renewal at proposed terms, pending security sign-off", detail: "12-month renewal, 8% uplift, contingent on this week's security review.", state: "pending_input", urgent: true, decidedAt: null, meetingId: "m-vendorco", sensitivity: "confidential", supersedesId: null },
  { id: "dec-2", title: "ClientCo SLA commitment: 99.9% uptime, 4h response on Sev-1", detail: null, state: "pending_input", urgent: true, decidedAt: null, meetingId: "m-clientco-review", sensitivity: "normal", supersedesId: null },
  { id: "dec-3", title: "Proceed with payments cutover Friday 6pm PT", detail: "Contingent on rollback runbook getting a second reviewer sign-off.", state: "pending_input", urgent: false, decidedAt: null, meetingId: "m-payments-retro", sensitivity: "normal", supersedesId: null },
  { id: "dec-4", title: "Hold platform team hiring req until Q3 budget confirmed", detail: null, state: "decided", urgent: false, decidedAt: h(-96), meetingId: "m-1-1-dana", sensitivity: "confidential", supersedesId: null },
  { id: "dec-5", title: "Use staging soak test results as the cutover go/no-go signal", detail: null, state: "decided", urgent: false, decidedAt: h(-30), meetingId: "m-payments-retro", sensitivity: "normal", supersedesId: null },
  { id: "dec-6", title: "Renew VendorCo month-to-month instead of annual", detail: "Superseded once security review timeline became clear — annual renewal back on the table.", state: "superseded", urgent: false, decidedAt: h(-200), meetingId: null, sensitivity: "normal", supersedesId: null },
];

export const proposals: Proposal[] = [
  { id: "prop-1", state: "pending", sourceKind: "email", fromName: "Tomas Reyes", fromEmail: "tomas@vendorco.com", subject: "Re: Renewal terms — need your sign-off by EOD Thursday", snippet: "Following up ahead of our call — can you confirm the security review will be done in time?", receivedAt: h(-2), sensitivity: "confidential", v2_category: "waiting_on_cto" },
  { id: "prop-2", state: "pending", sourceKind: "email", fromName: "Fiona Marsh", fromEmail: "fiona@clientco.com", subject: "SLA numbers for tomorrow's QBR", snippet: "Wanted to flag — our team specifically wants to see Sev-1 response time up front this time.", receivedAt: h(-5), sensitivity: "normal", v2_category: "waiting_on_cto" },
  { id: "prop-3", state: "pending", sourceKind: "email", fromName: "Legal (Outside Counsel)", fromEmail: "counsel@lawfirm.com", subject: "Payments processor contract — redlines attached", snippet: "Apologies for the delay — redlines attached, flagging two clauses that need your read.", receivedAt: h(-18), sensitivity: "restricted", v2_category: "waiting_on_cto" },
  { id: "prop-4", state: "pending", sourceKind: "email", fromName: "Priya Nandakumar", fromEmail: "priya@company.com", subject: "Hiring req — budget question", snippet: "Finance is asking whether this comes out of Q2 or Q3 budget before they'll approve the req.", receivedAt: h(-20), sensitivity: "confidential", v2_category: "delegated" },
  { id: "prop-5", state: "pending", sourceKind: "email", fromName: "Marcus Ellery", fromEmail: "marcus@company.com", subject: "Staging soak test — results attached", snippet: "24h soak test passed clean. Ready for your go-ahead on cutover.", receivedAt: h(-29), sensitivity: "normal", v2_category: "reference" },
  { id: "prop-6", state: "pending", sourceKind: "email", fromName: "Lin Osei", fromEmail: "lin@company.com", subject: "Re: rollback runbook review", snippet: "Reviewed — looks solid, one comment on the DB rollback step, otherwise good to sign off.", receivedAt: h(-3), sensitivity: "normal", v2_category: "delegated" },
  { id: "prop-7", state: "pending", sourceKind: "email", fromName: "Board Secretary", fromEmail: "secretary@company.com", subject: "Thursday board materials — final reminder", snippet: "Materials are due to the board portal by Wednesday 5pm.", receivedAt: h(-1), sensitivity: "normal", v2_category: "needs_triage" },
  { id: "prop-8", state: "pending", sourceKind: "email", fromName: "Fiona Marsh", fromEmail: "fiona@clientco.com", subject: "Signed MSA amendment attached", snippet: "Signed and attached — let us know once it's on file.", receivedAt: h(-40), sensitivity: "normal", v2_category: "reference" },
];

export const jobRuns: JobRun[] = [
  { job: "nudge-sweep", status: "succeeded", lastRunAt: h(-0.2), durationMs: 412, error: null },
  { job: "daily-brief", status: "succeeded", lastRunAt: h(-2.5), durationMs: 1830, error: null },
  { job: "calendar-sync", status: "succeeded", lastRunAt: h(-0.05), durationMs: 890, error: null },
  { job: "mail-sync", status: "succeeded", lastRunAt: h(-0.08), durationMs: 640, error: null },
  { job: "data-export", status: "succeeded", lastRunAt: h(-30), durationMs: 5200, error: null },
];

export const currentOperator = byId("p-arvin");
