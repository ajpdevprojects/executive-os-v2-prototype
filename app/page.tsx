import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Github } from "lucide-react";
import { FlowChain } from "@/components/landing/flow-chain";
import { cn } from "@/lib/utils";

const REPO_URL = "https://github.com/ajpdevprojects/executive-os-v2-prototype";

export const metadata: Metadata = {
  title: "Executive OS — Interactive Product Prototype",
  description:
    "A modern operating system concept for Executive Assistants and Chiefs of Staff — designed by Arvin Judd Piao. Explore the interactive prototype.",
};

export default function LandingPage() {
  return (
    <div className="min-h-dvh bg-[var(--surface-base)]">
      <SiteHeader />
      <main>
        <Hero />
        <ProblemSection />
        <SystemsSection />
        <WorkflowSection />
        <WorkspaceSection />
        <AboutSection />
        <FinalCta />
      </main>
      <SiteFooter />
    </div>
  );
}

/* ---------------------------------------------------------------------- */

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-[var(--topbar-height)] w-full items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface-base)]/80 px-4 backdrop-blur-md sm:px-6">
      <div className="flex h-6 w-6 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent-500)] text-[11px] font-bold text-white shrink-0">
        E
      </div>
      <span className="text-[13px] font-semibold text-[var(--text-primary)]">Executive OS</span>
      <span className="ml-auto flex items-center gap-1.5 sm:gap-3">
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1.5 rounded-[var(--radius-sm)] px-2.5 py-1.5 text-[12.5px] font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] sm:inline-flex"
        >
          <Github size={14} />
          GitHub
        </a>
        <Link
          href="/dashboard"
          className="inline-flex h-7 items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--accent-500)] px-3 text-[12.5px] font-medium text-white transition-colors hover:bg-[var(--accent-600)]"
        >
          Enter Prototype
          <ArrowRight size={13} />
        </Link>
      </span>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-[var(--border-subtle)] px-6 py-10">
      <div className="mx-auto flex max-w-[880px] flex-col items-center gap-3 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-[12.5px] text-[var(--text-disabled)]">
          Executive OS — an interactive product prototype by Arvin Judd Piao.
        </p>
        <a
          href={REPO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--text-tertiary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <Github size={13} />
          View source on GitHub
        </a>
      </div>
    </footer>
  );
}

/* ---------------------------------------------------------------------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 text-[12px] font-semibold uppercase tracking-[var(--tracking-wide)] text-[var(--accent-400)]">
      {children}
    </p>
  );
}

function Section({
  id,
  className,
  children,
}: {
  id: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("border-t border-[var(--border-subtle)] px-6 py-20 sm:py-28", className)}
    >
      <div className="mx-auto max-w-[880px]">{children}</div>
    </section>
  );
}

/* ---------------------------------------------------------------------- */

function Hero() {
  return (
    <section className="flex min-h-[calc(100dvh-var(--topbar-height))] flex-col justify-center px-6 py-20 sm:py-28">
      <div className="mx-auto flex w-full max-w-[880px] flex-col items-start animate-fade-in">
        <p className="mb-6 text-[13px] font-medium uppercase tracking-[var(--tracking-wide)] text-[var(--text-tertiary)]">
          Interactive Product Prototype
        </p>

        <h1 className="text-[56px] font-bold leading-[1.02] tracking-[var(--tracking-tight)] text-[var(--text-primary)] sm:text-[76px] md:text-[96px]">
          Executive OS
        </h1>

        <div className="mt-8 flex flex-col gap-1.5 text-[14px] text-[var(--text-secondary)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <span>
            <span className="text-[var(--text-tertiary)]">Designed by </span>
            <span className="font-semibold text-[var(--text-primary)]">Arvin Judd Piao</span>
          </span>
          <span className="hidden text-[var(--text-disabled)] sm:inline">·</span>
          <span className="text-[var(--text-tertiary)]">
            Executive Assistant <span className="text-[var(--text-disabled)]">·</span> Systems Designer
          </span>
        </div>

        <div className="mt-10 max-w-[620px] space-y-5 text-[16px] leading-relaxed text-[var(--text-secondary)] sm:text-[18px]">
          <p>
            Executive Assistants don&rsquo;t just manage calendars. They manage the flow of an entire
            organization.
          </p>
          <p>
            Executive OS is my vision for a modern operating system that helps Executive Assistants and
            Chiefs of Staff support technical executives with greater clarity, consistency, and
            confidence. Rather than juggling emails, meetings, projects, decisions, follow-ups, and
            operational context across disconnected tools, Executive OS brings everything together into
            one connected workspace.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent-500)] px-6 text-[15px] font-medium text-white shadow-[var(--shadow-md)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--accent-600)]"
          >
            Enter Prototype
            <ArrowRight size={16} />
          </Link>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-default)] px-6 text-[15px] font-medium text-[var(--text-primary)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--surface-hover)]"
          >
            <Github size={16} />
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------------- */

const PROBLEM_CHAIN = [
  "CEO / CTO",
  "Calendar",
  "Meetings",
  "Emails",
  "Projects",
  "Developers",
  "Clients",
  "Deadlines",
  "Follow-ups",
  "Documentation",
  "Status Reports",
  "Decision Tracking",
  "Personal Reminders",
  "Action Items",
];

function ProblemSection() {
  return (
    <Section id="the-problem">
      <Eyebrow>The Problem</Eyebrow>
      <h2 className="max-w-[720px] text-[30px] font-semibold leading-[1.15] tracking-[var(--tracking-tight)] text-[var(--text-primary)] sm:text-[38px]">
        Supporting a CTO isn&rsquo;t about remembering hundreds of tasks. It&rsquo;s about operating a
        complex system.
      </h2>

      <p className="mt-8 text-[15px] text-[var(--text-tertiary)]">Every day an Executive Assistant coordinates:</p>
      <FlowChain items={PROBLEM_CHAIN} className="mt-5" />

      <blockquote className="mt-10 border-l-2 border-[var(--accent-500)] pl-5 text-[19px] font-medium leading-snug text-[var(--text-primary)] sm:text-[22px]">
        You become the traffic controller for the executive organization.
      </blockquote>

      <p className="mt-8 max-w-[640px] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
        Executive OS was designed to reduce cognitive load by transforming these responsibilities into
        structured, repeatable operating systems.
      </p>
    </Section>
  );
}

/* ---------------------------------------------------------------------- */

const MEETING_CHAIN = ["Meeting", "Agenda", "Notes", "Decisions", "Action Items", "Owner", "Deadline", "Follow-up", "Completed"];

function SystemsSection() {
  return (
    <Section id="six-operating-systems">
      <Eyebrow>The Six Operating Systems</Eyebrow>
      <h2 className="max-w-[720px] text-[30px] font-semibold leading-[1.15] tracking-[var(--tracking-tight)] text-[var(--text-primary)] sm:text-[38px]">
        Executive OS is intentionally organized around six interconnected operating systems.
      </h2>

      <div className="mt-14 flex flex-col gap-14">
        <SystemCard n="01" title="Executive Dashboard" tagline="Mission Control for executive operations.">
          <p className="text-[14px] text-[var(--text-tertiary)]">Immediately answer:</p>
          <BulletList
            items={[
              "What needs attention?",
              "What is overdue?",
              "What is blocked?",
              "Who is waiting?",
              "What decisions are pending?",
              "What meetings are next?",
            ]}
          />
        </SystemCard>

        <SystemCard n="02" title="Meeting Operating System" tagline="Every meeting should produce the same outputs.">
          <FlowChain items={MEETING_CHAIN} className="mt-1" />
          <p className="mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            No meeting should ever end with:{" "}
            <span className="font-medium italic text-[var(--text-primary)]">&ldquo;We&rsquo;ll remember.&rdquo;</span>
          </p>
        </SystemCard>

        <SystemCard n="03" title="Action Tracking System" tagline="Your second brain.">
          <p className="text-[14px] text-[var(--text-tertiary)]">Every commitment includes:</p>
          <BulletList items={["Owner", "Priority", "Dependencies", "Deadline", "Follow-up", "Completion"]} />
          <p className="mt-5 text-[15px] font-medium text-[var(--text-primary)]">Nothing depends on memory.</p>
        </SystemCard>

        <SystemCard n="04" title="CTO Inbox" tagline="Emails become operational work.">
          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Instead of becoming forgotten conversations, important emails become tracked commitments with
            ownership and follow-up.
          </p>
        </SystemCard>

        <SystemCard n="05" title="Project Tracker" tagline="Development platforms manage engineering work.">
          <p className="text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Executive OS manages operational execution around that work.
          </p>
          <p className="mt-5 text-[14px] text-[var(--text-tertiary)]">Examples:</p>
          <BulletList
            items={["Approvals", "Blockers", "Stakeholders", "Client communication", "Executive decisions", "Delivery risk"]}
          />
        </SystemCard>

        <SystemCard n="06" title="Weekly Executive Review" tagline="One executive summary, every Friday.">
          <p className="text-[14px] text-[var(--text-tertiary)]">Every Friday Executive OS produces one executive summary containing:</p>
          <BulletList items={["Completed work", "Outstanding risks", "Delays", "Decisions needed", "Next week's priorities"]} />
          <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Helping executives stay informed without reading dozens of updates.
          </p>
        </SystemCard>
      </div>
    </Section>
  );
}

function SystemCard({
  n,
  title,
  tagline,
  children,
}: {
  n: string;
  title: string;
  tagline: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-[72px_1fr] sm:gap-8">
      <div className="text-[13px] font-mono font-semibold text-[var(--text-disabled)]">{n}</div>
      <div>
        <h3 className="text-[19px] font-semibold text-[var(--text-primary)] sm:text-[21px]">{title}</h3>
        <p className="mt-1.5 text-[14.5px] text-[var(--text-tertiary)]">{tagline}</p>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 flex flex-col gap-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-[var(--text-secondary)]">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-disabled)]" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ---------------------------------------------------------------------- */

const WORKFLOW_CHAIN = [
  "Morning",
  "Prepare the executive",
  "Meetings",
  "Capture decisions",
  "Track commitments",
  "Follow up",
  "Prepare tomorrow",
];

function WorkflowSection() {
  return (
    <Section id="daily-workflow">
      <Eyebrow>Daily Workflow</Eyebrow>
      <h2 className="max-w-[720px] text-[30px] font-semibold leading-[1.15] tracking-[var(--tracking-tight)] text-[var(--text-primary)] sm:text-[38px]">
        Executive OS is built around the real rhythm of executive support.
      </h2>

      <FlowChain items={WORKFLOW_CHAIN} className="mt-10" />

      <p className="mt-8 max-w-[640px] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
        Every workflow feeds back into one connected workspace.
      </p>
    </Section>
  );
}

/* ---------------------------------------------------------------------- */

const WORKSPACE_TREE = [
  "Mission Control",
  "Calendar",
  "Meetings",
  "Action Items",
  "Projects",
  "People",
  "Decisions",
  "Executive Reference",
  "Reports",
];

function WorkspaceSection() {
  return (
    <Section id="one-connected-workspace">
      <Eyebrow>One Connected Workspace</Eyebrow>
      <h2 className="text-[30px] font-semibold leading-[1.15] tracking-[var(--tracking-tight)] text-[var(--text-primary)] sm:text-[38px]">
        Executive OS
      </h2>

      <div className="mt-8 inline-flex flex-col rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-raised)] px-6 py-6 font-mono text-[14px] text-[var(--text-secondary)] sm:px-8 sm:py-7">
        {WORKSPACE_TREE.map((item, i) => (
          <span key={item} className="whitespace-nowrap">
            <span className="text-[var(--text-disabled)]">
              {i === WORKSPACE_TREE.length - 1 ? "└── " : "├── "}
            </span>
            {item}
          </span>
        ))}
      </div>

      <p className="mt-8 max-w-[640px] text-[15px] leading-relaxed text-[var(--text-secondary)] sm:text-[16px]">
        Everything shares the same source of truth.
      </p>
    </Section>
  );
}

/* ---------------------------------------------------------------------- */

function AboutSection() {
  return (
    <Section id="about-this-prototype">
      <Eyebrow>About This Prototype</Eyebrow>
      <h2 className="max-w-[720px] text-[26px] font-semibold leading-[1.2] tracking-[var(--tracking-tight)] text-[var(--text-primary)] sm:text-[32px]">
        This interactive product prototype demonstrates:
      </h2>

      <BulletList items={["Information Architecture", "Product Thinking", "Workflow Design", "UX Design", "Executive Operations"]} />

      <p className="mt-10 max-w-[640px] text-[13.5px] leading-relaxed text-[var(--text-disabled)]">
        All information shown uses mock data. This prototype demonstrates product direction, workflow
        design, and interaction design. It is not intended to represent a production-ready application.
      </p>
    </Section>
  );
}

/* ---------------------------------------------------------------------- */

function FinalCta() {
  return (
    <Section id="final-cta" className="py-24 sm:py-32">
      <div className="flex flex-col items-start gap-8">
        <h2 className="max-w-[560px] text-[32px] font-semibold leading-[1.15] tracking-[var(--tracking-tight)] text-[var(--text-primary)] sm:text-[42px]">
          See how it all comes together.
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/dashboard"
            className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--accent-500)] px-6 text-[15px] font-medium text-white shadow-[var(--shadow-md)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--accent-600)]"
          >
            Enter Prototype
            <ArrowRight size={16} />
          </Link>
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border-default)] px-6 text-[15px] font-medium text-[var(--text-primary)] transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] hover:bg-[var(--surface-hover)]"
          >
            <Github size={16} />
            View Source on GitHub
          </a>
        </div>
      </div>
    </Section>
  );
}
