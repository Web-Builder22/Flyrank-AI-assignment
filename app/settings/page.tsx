import { SiteShell } from "../components/site-shell";

export default function SettingsPage() {
  return (
    <SiteShell
      title="Settings"
      subtitle="Configure reminders, preferences, and integrations for your workflow."
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Notifications</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Email and mobile reminders for interviews and follow-ups.
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Integrations</h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Connect LinkedIn, Google Calendar, and a personal CRM later.
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
