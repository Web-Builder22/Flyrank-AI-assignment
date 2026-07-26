import { SiteShell } from "../components/site-shell";

export default function InsightsPage() {
  return (
    <SiteShell
      title="Insights"
      subtitle="Track response rates and momentum trends as the tracker grows."
    >
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            Response rate
          </p>
          <p className="mt-3 text-4xl font-semibold text-[var(--foreground)]">64%</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Up 12% from last week</p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
            Follow-up cadence
          </p>
          <p className="mt-3 text-4xl font-semibold text-[var(--foreground)]">3x</p>
          <p className="mt-2 text-sm text-[var(--muted)]">Two follow-ups scheduled this week</p>
        </div>
      </div>
    </SiteShell>
  );
}
