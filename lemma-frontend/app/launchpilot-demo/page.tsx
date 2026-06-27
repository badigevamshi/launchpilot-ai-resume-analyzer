export default function LaunchPilotDemo() {
  return (
    <main className="min-h-screen bg-slate-50 p-10">
      <h1 className="text-5xl font-bold">
        🚀 LaunchPilot AI
      </h1>

      <p className="mt-3 text-gray-600">
        AI Job Application Command Centre
      </p>

      <div className="mt-10 grid grid-cols-2 gap-6">

        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">
            Resume Score
          </h2>

          <p className="mt-4 text-5xl font-bold text-green-600">
            92%
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">
            Applications
          </h2>

          <p className="mt-4 text-5xl font-bold">
            28
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">
            Interviews
          </h2>

          <p className="mt-4 text-5xl font-bold">
            4
          </p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-xl font-semibold">
            AI Suggestions
          </h2>

          <ul className="mt-4 space-y-2">
            <li>✓ Learn Docker</li>
            <li>✓ Improve Resume</li>
            <li>✓ Apply to Microsoft</li>
          </ul>
        </div>

      </div>
    </main>
  );
}