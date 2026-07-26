import { SiteShell } from "./components/site-shell";

const stats = [
  { label: "Open applications", value: "12" },
  { label: "Interviews this week", value: "3" },
  { label: "Offers in progress", value: "1" },
];

export default function Page() {
  return (
    <SiteShell
      title="Dashboard"
      subtitle="Your job search is organized into one calm workspace with room to grow."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5"
          >
            <p className="text-sm text-[var(--muted)]">{stat.label}</p>
            <p className="mt-3 text-3xl font-semibold text-[var(--foreground)]">{stat.value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
        <h2 className="text-lg font-semibold text-[var(--foreground)]">This week’s focus</h2>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Revise your portfolio, send two tailored follow-ups, and prep for tomorrow’s panel review.
        </p>
      </div>
    </SiteShell>
  );
}