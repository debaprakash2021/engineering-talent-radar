function SectionHeader({
  title,
  description,
  action = null,
}) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div>
        {title && (
          <h1 className="text-4xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
        )}

        {description && (
          <p
            className={`max-w-3xl text-slate-600 ${
              title ? "mt-2" : ""
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div>{action}</div>}
    </div>
  );
}

export default SectionHeader;