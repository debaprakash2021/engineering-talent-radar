function EmptyState({
  title = "No Data",
  description = "Nothing to display.",
  action = null,
}) {
  return (
    <div className="flex h-72 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-slate-700">
          {title}
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          {description}
        </p>

        {action && (
          <div className="mt-6">
            {action}
          </div>
        )}
      </div>
    </div>
  );
}

export default EmptyState;