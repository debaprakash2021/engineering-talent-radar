function Header({ onRefresh }) {
  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
      <div>
        <p className="text-sm font-medium text-slate-500">
          Engineering Hiring Intelligence Platform
        </p>

        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="text-xs text-slate-500">
            Last Updated
          </p>

          <p className="text-sm font-medium text-slate-700">
            Just Now
          </p>
        </div>

        <button
          onClick={onRefresh}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
        >
          Refresh
        </button>
      </div>
    </header>
  );
}

export default Header;