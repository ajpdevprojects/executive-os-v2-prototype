import {
  LayoutGrid,
  Inbox,
  CalendarDays,
  CheckSquare,
  Scale,
  FolderKanban,
  Users,
  BookOpen,
  BarChart3,
  Settings as SettingsIcon,
  Activity,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  badgeCount?: number;
};

/**
 * Primary IA per the approved V2 Brief (Mission Control / CTO Inbox /
 * Meetings / Execution / Projects / People / Executive Reference / Reports /
 * Settings — "Executive Reference" renamed from "Knowledge" per the
 * Founder's Design Review Approved decision: read-only reference workspace,
 * never a document editor or wiki, unless a future Change Request expands
 * it). Decisions is kept first-class (not named in the Brief's
 * literal nav list) because the Brief's own Prototype Requirements name
 * "Decision workflow" as a required interactive workflow, and the
 * production Decision Engine is a distinct entity from Commitment — see
 * docs/V2_INFORMATION_ARCHITECTURE.md for the explanation.
 */
export const primaryNav: NavItem[] = [
  { href: "/dashboard", label: "Mission Control", icon: LayoutGrid },
  { href: "/inbox", label: "CTO Inbox", icon: Inbox, badgeCount: 8 },
  { href: "/meetings", label: "Meetings", icon: CalendarDays },
  { href: "/execution", label: "Execution", icon: CheckSquare, badgeCount: 2 },
  { href: "/decisions", label: "Decisions", icon: Scale, badgeCount: 3 },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/people", label: "People", icon: Users },
  { href: "/reference", label: "Executive Reference", icon: BookOpen },
  { href: "/reports", label: "Reports", icon: BarChart3 },
];

export const utilityNav: NavItem[] = [
  { href: "/jobs", label: "Job Health", icon: Activity },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];
