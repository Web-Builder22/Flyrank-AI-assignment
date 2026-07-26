async function getHealthData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch health data");
  }

  return response.json();
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <main className="flex min-h-screen items-center justify-center bg-[var(--background)] px-4 py-12 text-[var(--foreground)]">
      <section className="w-full max-w-2xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
          Health check
        </p>
        <h1 className="mt-3 text-3xl font-semibold">Live data rendering</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">
          This page fetches a small public API response at request time so the app has a working health check experience.
        </p>
        <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface-muted)] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[var(--muted)]">
            API payload
          </p>
          <pre className="mt-3 overflow-x-auto text-sm text-[var(--foreground)]">
{JSON.stringify(data, null, 2)}
          </pre>
        </div>
      </section>
    </main>
  );
}
