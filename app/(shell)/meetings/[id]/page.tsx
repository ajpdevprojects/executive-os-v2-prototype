import { notFound } from "next/navigation";
import { meetings } from "@/lib/mock-data";
import { MeetingWorkspaceContent } from "./meeting-workspace-content";

export function generateStaticParams() {
  return meetings.map((m) => ({ id: m.id }));
}

export default async function MeetingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meeting = meetings.find((m) => m.id === id);
  if (!meeting) notFound();
  return <MeetingWorkspaceContent meetingId={id} />;
}
