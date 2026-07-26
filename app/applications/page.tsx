import { SiteShell } from "../components/site-shell";

const applicationCards = [
  { company: "Northstar Labs", role: "Senior Product Designer", stage: "Interview scheduled" },
  { company: "Lumen Studio", role: "Frontend Engineer", stage: "Portfolio review" },
  { company: "Pine & Pixel", role: "Product Manager", stage: "Awaiting recruiter reply" },
];

export default function ApplicationsPage() {
  return (
    <SiteShell
      title="Applications"
      subtitle="Keep the funnel moving with a lightweight to-do view for every opportunity."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {applicationCards.map((item) => (
          <article
            key={item.company}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
          >
            <p className="text-sm font-semibold text-[var(--accent)]">{item.stage}</p>
            <h2 className="mt-2 text-lg font-semibold text-[var(--foreground)]">{item.role}</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">{item.company}</p>
          </article>
        ))}
      </div>
    </SiteShell>
  );
}
