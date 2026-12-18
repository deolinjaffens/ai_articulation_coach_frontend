export function LandingPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl items-center px-6 py-16 sm:px-10">
      <section className="max-w-3xl" aria-labelledby="landing-title">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky-700">
          AI Articulation Coach
        </p>
        <h1
          id="landing-title"
          className="text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl"
        >
          Practise English articulation with confidence
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          A focused learning experience for guided speech exercises,
          conversation practice, and transcript-based feedback.
        </p>
        <div className="mt-8 inline-flex rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
          Frontend foundation is ready. Learner features are under development.
        </div>
      </section>
    </main>
  );
}
