export function App() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#070a0f] px-6 text-center text-slate-100">
      <div className="max-w-md rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Petziq is Temporarily Offline</h1>
        <p className="mt-2 text-sm text-slate-400">
          We are currently paused for maintenance. Please check back soon.
        </p>
      </div>
    </div>
  );
}

export default App;
