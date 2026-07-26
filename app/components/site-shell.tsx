import Link from "next/link";

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/applications", label: "Applications" },
  { href: "/interviews", label: "Interviews" },
  { href: "/insights", label: "Insights" },
  { href: "/settings", label: "Settings" },
  { href: "/health", label: "Health" },
];

type SiteShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
};

export function SiteShell({ title, subtitle, children }: SiteShellProps) {
  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="border-b border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--accent)]">
              Job Tracker
            </p>
            <h2 className="text-lg font-semibold text-[var(--foreground)]">
              Applications at a glance
            </h2>
          </div>
          <nav className="hidden gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-2 text-sm font-medium text-[var(--foreground)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:px-8">
        <aside className="w-full lg:w-64">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
              Navigation
            </p>
            <nav className="mt-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm font-medium text-[var(--foreground)] transition hover:bg-[var(--surface-muted)]"
                >
                  <span>{item.label}</span>
                  <span className="text-[var(--muted)]">→</span>
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        <main className="flex-1">
          <section className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                  Foundation build
                </p>
                <h1 className="text-2xl font-semibold text-[var(--foreground)]">{title}</h1>
              </div>
              <p className="max-w-2xl text-sm text-[var(--muted)]">{subtitle}</p>
            </div>
            <div className="mt-8">{children}</div>
          </section>
        </main>
      </div>
    </div>
  );
}
