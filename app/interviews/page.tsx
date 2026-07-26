import { SiteShell } from "../components/site-shell";

const interviews = [
  { day: "Today", time: "2:00 PM", title: "Design systems walkthrough" },
  { day: "Tomorrow", time: "11:30 AM", title: "Engineering panel" },
  { day: "Thu", time: "4:00 PM", title: "Hiring manager conversation" },
];

export default function InterviewsPage() {
  return (
    <SiteShell
      title="Interviews"
      subtitle="A simple calendar-style placeholder to capture upcoming conversations."
    >
      <div className="space-y-3">
        {interviews.map((item) => (
          <div
            key={item.title}
            className="flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="text-sm font-semibold text-[var(--accent)]">{item.day}</p>
              <h2 className="text-lg font-semibold text-[var(--foreground)]">{item.title}</h2>
            </div>
            <p className="mt-2 text-sm text-[var(--muted)] sm:mt-0">{item.time}</p>
          </div>
        ))}
      </div>
    </SiteShell>
  );
}
